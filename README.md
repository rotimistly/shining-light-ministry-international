# Shining Light Power Ministry International

Mobile-first church website for Agbarho, Delta State, Nigeria. Built with Next.js 15, React 19 and Supabase.

## Project status
- The Supabase project has already been provisioned and its church schema/RLS setup has been applied.
- The public website reads church profile, live stream, sermons, hymns, announcements, events and gallery content from Supabase.
- The /admin route provides email/password sign-in and a management dashboard.
- Public content starts empty; Sunday service is 8AM–10AM and Thursday service is 10AM–12PM.
- The website has not been deployed to Netlify yet.

## Deploy to Netlify
1. In Netlify, choose **Add new site → Import an existing project**.
2. Choose GitHub and select `rotimistly/shining-light-ministry-international`.
3. Set branch to `public`.
4. Build command: `npm run build`. Netlify should use the Next.js plugin in `netlify.toml`.
5. Add these environment variables in Site configuration → Environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL` = `https://jjpfvjpozngeqvjwhiwe.supabase.co`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = the Supabase **publishable** key from Project Settings → API Keys (the key beginning `sb_publishable_`).
6. Deploy the site. After deployment, copy the Netlify URL.
7. In Supabase Authentication → URL Configuration, set the Site URL to the Netlify URL and add it to Redirect URLs.

Never use or expose the Supabase service_role/secret key in frontend environment variables or GitHub.

## Create the first admin
1. In Supabase → Authentication → Users, create the first admin user with email/password.
2. Copy that user's UUID.
3. In Supabase SQL Editor run:
   ```sql
   insert into public.admin_users(user_id, role)
   values ('PASTE_AUTH_USER_UUID_HERE', 'owner');
   ```
4. Visit `https://YOUR-NETLIFY-SITE/admin` and sign in.

Public signups should remain disabled. Add additional staff through the `admin_users` table with roles `admin` or `editor`.

## Included
- Church profile, services, live stream, sermons, hymns, announcements, events and gallery.
- Attendance check-in, private prayer requests and giving-intent submissions.
- Private admin area for managing church content and reviewing submissions.
- Supabase row-level security and media storage bucket.

## Production notes
- The `church-media` storage bucket exists. The current admin uses URL fields; upload files to Supabase Storage and paste their public URLs.
- Giving submissions are recorded as **pending**; they are not bank-payment verification. Finance admins must verify transfers before marking them confirmed.
- Browser push notifications are not activated; provider credentials and a subscription flow are still needed.
- Add CAPTCHA/rate limiting to public forms and review RLS policies before production launch.
- Keep the repository private if you prefer to keep implementation source code private.
