# Klippo web app

This is the browser version of the personal finance tracker. GitHub Pages serves the static files in `site/`; Supabase Auth, Postgres, Row Level Security, and private Storage provide accounts and synchronized data.

## Set up Supabase

1. Create a Supabase project.
2. Open **SQL Editor**, paste in `supabase/schema.sql`, and run it. This creates the tables, per-account RLS policies, and private receipt and avatar buckets.
   - If the project already uses the earlier schema, run `supabase/migrations/20261206_merchant_profile_avatars.sql` in the SQL Editor to add transaction stores and the private profile-photo bucket with per-user policies.
3. In **Project Settings → API**, copy the Project URL and the publishable key (or legacy `anon` key) into `site/config.js`.
   - The publishable/anon key is intended for a browser app. Keep the RLS policies enabled.
   - Never put a `service_role` or secret key in this website.
4. In **Authentication → URL Configuration**, set the Site URL to your Pages URL, for example `https://USERNAME.github.io/REPOSITORY/`. Add that same URL under Redirect URLs. This is used by email confirmation and password reset links.
5. In **Authentication → Providers → Email**, configure email confirmation as you prefer. With confirmation enabled, new users must confirm their email before signing in.

## Publish with GitHub Pages

1. Push this project to a GitHub repository on the `main` branch. Do not commit `moneywise-local-backup.json` or any private export file.
2. In the repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
3. The workflow at `.github/workflows/deploy-pages.yml` publishes the `site/` folder on pushes to `main`. If your default branch has a different name, update the workflow branch filter.
4. Wait for the **Deploy Klippo to GitHub Pages** workflow to finish. GitHub will show the website URL in **Settings → Pages**.

GitHub Pages is a public static host, so the app does not keep private user records in the website files. The browser connects to Supabase, and the RLS policies restrict each signed-in account to its own rows and receipt folder.

## Move existing local data

From the project directory, create a local JSON backup:

```powershell
.\.venv\Scripts\python.exe export_local_backup.py
```

Sign in to the published site, select **Import local backup**, and choose `moneywise-local-backup.json`. The importer carries over transactions, goals, categories, and attached receipt files. The backup contains private financial notes and receipt images: keep it off GitHub and delete it when the import is complete.

The local Tkinter program (`main.py`) remains available as a separate offline app. Its local accounts and the web app's Supabase accounts are separate; use the backup importer to move local data to the web app.
