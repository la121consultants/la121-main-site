# Website sign-ups and eBooks

The sign-up, CV, website quote, work experience and partnership forms, and the eBook shop, use the "LA121 Skill Sim" Supabase project
(`iklfateashawdziisnoa`), because that project already sends email and takes payments for LA121.
The jobs and admin pages still use the project in `supabase/`.

- `schema.sql`: the `website_requests` table, the private eBook storage and the schedules
- `website-request`: saves a form and emails admin@la121consultants.co.uk straight away
- `website-daily-signups`: emails the list of new sign-ups through Resend. Not scheduled: since December 2026 a daily
  scheduled task in Claude does this through Gmail, with the two `website_signups_` functions in `schema.sql`.
- `website-ebooks`: takes an eBook payment through Stripe, gives the buyer their download and emails them a link to it.
  The PDFs are in the private `website-ebooks` storage bucket, named after the ids in the function
  (`ai.pdf`, `returning.pdf`, `networking.pdf`, `side-hustle.pdf`). To update an eBook, upload the new file under the same name.
  Never put them in this repository, because it is public.

The emails these functions send need a working `RESEND_API_KEY` secret (without one, forms and downloads still work), and `website-ebooks` also needs `STRIPE_SECRET_KEY`.
They are deployed with JWT checking off.
