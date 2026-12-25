# Website sign-ups

The sign-up, CV and website quote forms save to the "LA121 Skill Sim" Supabase project
(`iklfateashawdziisnoa`), because that project already sends email for LA121.
The older pages (eBooks, jobs, partnerships, admin) still use the project in `supabase/`.

- `schema.sql`: the `website_requests` table and the daily schedule
- `website-request`: saves a form and emails admin@la121consultants.co.uk straight away
- `website-daily-signups`: emails the list of new sign-ups every day at 18:00 UTC. Sends nothing on a day with none.

Both functions need the `RESEND_API_KEY` secret and are deployed with JWT checking off.
