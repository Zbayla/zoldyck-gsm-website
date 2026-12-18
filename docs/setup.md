# Zoldyck Family GSM — website + contact backend

| File | What it is |
|---|---|
| `index.html` | Public website (HU/EN). Fonts and animation libraries are built in, so it's one self-contained file. |
| `admin.html` | Staff inbox for contact-form messages (HU/EN). Not linked from the site and hidden from search engines. |
| `backend/schema.sql` | Database setup for Supabase: messages table, security rules, staff list, flood protection, live updates. |

## Right now: demo mode
With no database connected, both pages run in **demo mode**. Form messages are saved in the browser, and
`admin.html` (open it in the same browser) shows them, with a few sample messages added so you can present the flow.

## Going live (about 10 minutes)
1. Create a Supabase project, or use an existing one. Open **SQL Editor**, paste `backend/schema.sql` and click **Run**.
2. **Authentication → Users → Add user**: create a login for each staff member. Then run this for each one:
   `insert into public.staff (user_id, name) values ('<user id>', 'Name');`
3. **Authentication → Providers → Email**: turn off "Allow new users to sign up", so only staff you add can log in.
4. **Project Settings → API**: copy the *Project URL* and the *publishable / anon* key.
   Paste both into `const BACKEND={url:"",anonKey:""}` near the top of the script in **both** `index.html` and `admin.html`.
5. Upload both files to your hosting (for example Cloudflare Pages). The inbox will be at `yourdomain/admin.html`.

The anon key is safe to put in the page: the database rules only let visitors *add* messages, never read them.
Only logged-in users on the staff list can read or update messages.

## How the form works
- **Phone is the default** way to reply. The customer can switch to e-mail, and then e-mail becomes required.
- The database also enforces this: a message needs a phone number unless e-mail was chosen.
- There's a hidden bot trap, and a limit of 5 messages per phone/e-mail every 10 minutes.
- The repair tool's "Send via form" button fills in the form for the customer.

## Editing content
- **Shops, opening hours and phone numbers**: `const SHOPS=[...]` in `index.html`.
- **Shop photos**: these currently load from the shops' Google Maps listings. For the long term, upload your own photos
  next to `index.html` (for example `shop-muzeum.jpg`) and set `photo:"shop-muzeum.jpg"` on each shop.
  The black-and-yellow halftone effect is applied automatically to any photo.
- **All text in both languages**: the `const T={hu:{...},en:{...}}` block.
