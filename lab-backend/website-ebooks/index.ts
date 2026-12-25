import { createClient } from "npm:@supabase/supabase-js@2";

// Sells the eBooks on la121consultants.co.uk/ebooks.
//   { action: "buy", ebook }            starts a Stripe payment and returns its link
//   { action: "download", session_id }  checks the payment and returns a private download link
//   { action: "email" }                 emails buyers who closed the page before it could (see schema.sql)
// The files are in the private "website-ebooks" storage bucket.

const SITE = "https://www.la121consultants.co.uk";
const FROM = "LA121 Consultants <noreply@la121consultants.co.uk>";
const ADMIN = "admin@la121consultants.co.uk";
const LINK_SECONDS = 3600;

// Prices are in pence. Change the price shown on the page too: src/pages/EbooksPage.tsx
const ebooks: Record<string, { title: string; pence: number }> = {
  ai: { title: "Smart Ways to Use AI to Land Your Next Job", pence: 199 },
  returning: { title: "Returning to Work After Having a Baby", pence: 999 },
  networking: { title: "Networking: Unlocking Career Success", pence: 999 },
  "side-hustle": { title: "Side Hustle Success Playbook", pence: 1499 },
};
const known = (id: unknown): id is string => typeof id === "string" && Object.hasOwn(ebooks, id);

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

interface Session {
  id: string;
  url: string | null;
  created: number;
  payment_status: string;
  metadata: Record<string, string> | null;
  customer_details: { email: string | null } | null;
}

const stripe = async <T>(path: string, params?: Record<string, string>): Promise<T> => {
  const res = await fetch(`https://api.stripe.com/v1/${path}`, {
    method: params ? "POST" : "GET",
    headers: { Authorization: `Bearer ${Deno.env.get("STRIPE_SECRET_KEY")}` },
    body: params && new URLSearchParams(params),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(`Stripe ${res.status}: ${data.error?.message}`);
  return data;
};

/** Send people back to the site they came from, but only if it is ours. */
const returnTo = (origin: string | null) =>
  origin && /^https:\/\/((www\.)?la121consultants\.co\.uk|la121-launchpad-[a-z0-9-]+\.vercel\.app)$/.test(origin) ? origin : SITE;

/** A private link to the file. Fails if the file isn't in storage. */
const fileLink = async (id: string) => {
  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
    auth: { persistSession: false },
  });
  const { data, error } = await db.storage
    .from("website-ebooks")
    .createSignedUrl(`${id}.pdf`, LINK_SECONDS, { download: `${ebooks[id].title.replace(/:/g, "")}.pdf` });
  if (error) throw new Error(`Storage, ${id}.pdf: ${error.message}`);
  return data.signedUrl;
};

const buy = async (id: string, origin: string) => {
  await fileLink(id); // never take money for a file we can't send
  const { title, pence } = ebooks[id];
  const session = await stripe<Session>("checkout/sessions", {
    mode: "payment",
    "line_items[0][quantity]": "1",
    "line_items[0][price_data][currency]": "gbp",
    "line_items[0][price_data][unit_amount]": String(pence),
    "line_items[0][price_data][product_data][name]": title,
    "line_items[0][price_data][product_data][description]": "eBook (PDF) from LA121 Consultants. Downloads straight after payment.",
    "metadata[website_ebook]": id,
    success_url: `${origin}/ebook-download?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/ebooks`,
  });
  return session.url;
};

const paid = (s: Session) => s.payment_status === "paid" && known(s.metadata?.website_ebook);

/** Emails the buyer a link to the download page, once per purchase. */
const emailBuyer = async (s: Session) => {
  const to = s.customer_details?.email;
  if (!to || s.metadata?.emailed) return;
  const { title } = ebooks[s.metadata!.website_ebook];
  const link = `${SITE}/ebook-download?session_id=${s.id}`;
  const sent = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${Deno.env.get("RESEND_API_KEY")}`,
      "Idempotency-Key": `website-ebook-${s.id}`,
    },
    body: JSON.stringify({
      from: FROM,
      to: [to],
      reply_to: ADMIN,
      subject: `Your eBook: ${title}`,
      html: `<div style="font-family:Arial,sans-serif;font-size:16px;color:#12305f;max-width:600px">
        <h2>Thank you for buying ${title}</h2>
        <p>If it hasn’t downloaded already, you can get your copy here:</p>
        <p><a href="${link}" style="display:inline-block;background:#12305f;color:#ffffff;padding:14px 26px;border-radius:8px;text-decoration:none;font-weight:bold">Download my eBook</a></p>
        <p>Any problems? Reply to this email and we’ll help.</p>
        <p>LA121 Consultants</p></div>`,
    }),
  });
  if (!sent.ok) throw new Error(`Email ${sent.status}: ${await sent.text()}`);
  await stripe(`checkout/sessions/${s.id}`, { "metadata[emailed]": "yes" });
};
const tryEmail = (s: Session) => emailBuyer(s).catch((e) => console.error("email failed:", e.message));

const download = async (sessionId: string) => {
  const session = await stripe<Session>(`checkout/sessions/${sessionId}`).catch((e) => {
    console.error("payment check failed:", e.message);
    return null;
  });
  if (!session || !paid(session)) return json({ error: "Payment not found" }, 402);

  const id = session.metadata!.website_ebook;
  await tryEmail(session);
  return json({ title: ebooks[id].title, url: await fileLink(id) });
};

const emailMissed = async () => {
  const now = Math.floor(Date.now() / 1000);
  const { data } = await stripe<{ data: Session[] }>(
    `checkout/sessions?limit=100&status=complete&created[gte]=${now - 2 * 86400}&created[lte]=${now - 600}`,
  );
  const missed = data.filter((s) => paid(s) && !s.metadata?.emailed);
  for (const s of missed) await tryEmail(s);
  return json({ ok: true });
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: cors });
  if (req.method !== "POST") return json({ error: "Use POST" }, 405);
  const input = await req.json().catch(() => null);

  try {
    if (input?.action === "buy" && known(input.ebook))
      return json({ url: await buy(input.ebook, returnTo(req.headers.get("origin"))) });
    if (input?.action === "download" && typeof input.session_id === "string" && /^cs_\w{10,200}$/.test(input.session_id))
      return await download(input.session_id);
    if (input?.action === "email") return await emailMissed();
    return json({ error: "Invalid request" }, 400);
  } catch (e) {
    console.error(e instanceof Error ? e.message : e);
    return json({ error: "Something went wrong" }, 500);
  }
});
