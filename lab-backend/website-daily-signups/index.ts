import { createClient } from "npm:@supabase/supabase-js@2";

// Runs once a day (see schema.sql). Emails everyone who signed up since the last list.
// Each sign-up is listed once, so calling this twice does not send a second email.

const TO = "admin@la121consultants.co.uk";
const FROM = "LA121 website <noreply@la121consultants.co.uk>";
const labels: Record<string, string> = {
  support: "Personalised service",
  cv: "CV revamp",
  website: "Website quote",
  work: "Work experience",
  partner: "Partnership",
};

const esc = (text: string) =>
  text.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
const uk = (iso: string) =>
  new Date(iso).toLocaleString("en-GB", { timeZone: "Europe/London", weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

Deno.serve(async () => {
  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
    auth: { persistSession: false },
  });

  // Claim the rows first so two runs at once cannot both send them.
  const { data, error } = await db
    .from("website_requests")
    .update({ listed_at: new Date().toISOString() })
    .is("listed_at", null)
    .select("id, created_at, kind, name, email, phone, need");
  if (error) {
    console.error("read failed:", error.message);
    return json({ error: "Could not read sign-ups" }, 500);
  }
  if (!data.length) return json({ ok: true, sent: false });

  const people = data.sort((a, b) => a.created_at.localeCompare(b.created_at));
  const cell = (html: string) => `<td style="padding:10px;border-bottom:1px solid #c9d6ec;vertical-align:top">${html}</td>`;
  const count = `${people.length} new sign-up${people.length === 1 ? "" : "s"}`;

  try {
    const sent = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${Deno.env.get("RESEND_API_KEY")}` },
      body: JSON.stringify({
        from: FROM,
        to: [TO],
        subject: `${count} on the LA121 website`,
        html: `<div style="font-family:Arial,sans-serif;font-size:15px;color:#12305f">
          <h2>${count}</h2>
          <table style="border-collapse:collapse;width:100%;text-align:left">
          <tr>${["When", "Who", "Signed up for", "What they need"].map((h) => `<th style="padding:10px;border-bottom:2px solid #12305f">${h}</th>`).join("")}</tr>
          ${people
            .map(
              (p) =>
                `<tr>${cell(uk(p.created_at))}${cell(`<strong>${esc(p.name)}</strong><br>${esc(p.email)}${p.phone ? `<br>${esc(p.phone)}` : ""}`)}${cell(labels[p.kind] ?? "")}${cell(esc(p.need).replace(/\n/g, "<br>"))}</tr>`,
            )
            .join("")}
          </table></div>`,
      }),
    });
    if (!sent.ok) throw new Error(`${sent.status} ${await sent.text()}`);
  } catch (e) {
    console.error("email failed:", e instanceof Error ? e.message : e);
    // Put them back so tomorrow's email includes them.
    await db.from("website_requests").update({ listed_at: null }).in("id", people.map((p) => p.id));
    return json({ error: "Email failed" }, 500);
  }
  return json({ ok: true, sent: true, count: people.length });
});
