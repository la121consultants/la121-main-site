import { createClient } from "npm:@supabase/supabase-js@2";

// Receives the sign-up, CV, website quote, work experience and partnership forms from la121consultants.co.uk.
// Saves the request first, then emails it, so nothing is lost if the email fails.

const TO = "admin@la121consultants.co.uk";
const FROM = "LA121 website <noreply@la121consultants.co.uk>";
const MAX_PER_HOUR = 30; // across the whole site, to stop a bot flooding the inbox

const labels: Record<string, string> = {
  support: "Personalised service sign-up",
  cv: "CV revamp request",
  website: "Website quote request",
  work: "Work experience application",
  partner: "Partnership enquiry",
};

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

const clean = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");
const oneLine = (text: string) => text.replace(/\s+/g, " ");
const esc = (text: string) =>
  text.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: cors });
  if (req.method !== "POST") return json({ error: "Use POST" }, 405);

  const input = await req.json().catch(() => null);
  if (!input || typeof input !== "object") return json({ error: "Invalid request" }, 400);

  // Hidden field filled in, or sent within two seconds of opening: a bot. Say yes and drop it.
  if (clean(input.company, 100) || Number(input.seconds) < 2) return json({ ok: true });

  const row = {
    kind: clean(input.kind, 20),
    name: oneLine(clean(input.name, 100)),
    email: clean(input.email, 200),
    phone: oneLine(clean(input.phone, 30)) || null,
    need: clean(input.need, 4000),
    page: clean(input.page, 200) || null,
  };
  if (!Object.hasOwn(labels, row.kind) || !row.name || !row.need || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(row.email))
    return json({ error: "Please check your details" }, 400);

  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
    auth: { persistSession: false },
  });

  const { count, error: countError } = await db
    .from("website_requests")
    .select("id", { count: "exact", head: true })
    .gte("created_at", new Date(Date.now() - 3600_000).toISOString());
  if (countError) {
    console.error("count failed:", countError.message);
    return json({ error: "Could not save" }, 500);
  }
  if ((count ?? 0) >= MAX_PER_HOUR) return json({ error: "Too many requests" }, 429);

  const { data: saved, error } = await db.from("website_requests").insert(row).select("id").single();
  if (error) {
    console.error("save failed:", error.message);
    return json({ error: "Could not save" }, 500);
  }

  const line = (label: string, value: string) => `<p><strong>${label}:</strong> ${esc(value)}</p>`;
  try {
    const sent = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${Deno.env.get("RESEND_API_KEY")}` },
      body: JSON.stringify({
        from: FROM,
        to: [TO],
        reply_to: row.email,
        subject: `${labels[row.kind]}: ${row.name}`,
        html: `<div style="font-family:Arial,sans-serif;font-size:16px;color:#12305f;max-width:600px">
          <h2>${labels[row.kind]}</h2>
          ${line("Name", row.name)}${line("Email", row.email)}${row.phone ? line("Phone", row.phone) : ""}
          <p><strong>What they need:</strong><br>${esc(row.need).replace(/\n/g, "<br>")}</p>
          <p>Reply to this email to answer them.</p></div>`,
      }),
    });
    if (!sent.ok) throw new Error(`${sent.status} ${await sent.text()}`);
    await db.from("website_requests").update({ emailed_at: new Date().toISOString() }).eq("id", saved.id);
  } catch (e) {
    // Still saved, and still included in the daily list.
    console.error("email failed:", e instanceof Error ? e.message : e);
  }
  return json({ ok: true });
});
