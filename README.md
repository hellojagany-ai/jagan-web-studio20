# Premium Website Design & Development Agency

A polished, responsive Next.js showcase site with six industry demo concepts, services, pricing, FAQs, WhatsApp CTA and a lead enquiry form.

## 1. Requirements
- Node.js 18.17+ (Node 20 LTS recommended)
- npm
- Supabase project (for persistent lead storage)

## 2. Run locally
```bash
npm install
cp .env.example .env.local
npm run dev
```
Open http://localhost:3000.

## 3. Configure your brand
Edit `.env.local`:
- `NEXT_PUBLIC_AGENCY_NAME`: Jagan Web Studio (default)
- `NEXT_PUBLIC_WHATSAPP_NUMBER`: 917670992687 (default)
- `NEXT_PUBLIC_CONTACT_EMAIL`: hellojagany@gmail.com (default)

Also edit `lib/site.ts` to change service copy, sample demos and package prices. Replace the demo imagery with properly licensed images you own or are allowed to use.

## 4. Enable enquiry form storage
1. Create a Supabase project.
2. Open the SQL editor and run `supabase/schema.sql`.
3. Copy the project URL to `NEXT_PUBLIC_SUPABASE_URL`.
4. Copy the service-role key to `SUPABASE_SERVICE_ROLE_KEY` in `.env.local`.
5. Restart the dev server.

Keep `SUPABASE_SERVICE_ROLE_KEY` private. Never prefix it with `NEXT_PUBLIC_`. Do not commit `.env.local`.

If Supabase is not configured, the form intentionally shows a setup message and the WhatsApp contact link remains available. It does not pretend that a lead was saved.

## 5. Production build
```bash
npm run build
npm start
```
Deploy to Vercel or another Node-compatible Next.js host. Add the same environment variables in the hosting dashboard. Configure your own domain and verify the production form end-to-end before advertising it.

## 6. Before sharing with customers
- Replace NOVA DIGITAL and sample contact details.
- Set your real WhatsApp number and email.
- Confirm package prices and exactly what each package includes.
- Replace sample concepts with your own work as it becomes available.
- Add your privacy policy and terms if collecting customer data.
- Test the site on mobile and submit a test enquiry.
- Confirm your domain, hosting, payment and maintenance terms separately.

## Important
The six showcase tiles are illustrative concepts, not claims of completed client work. Pricing is editable and shown as starting prices. This project is a deployable starter implementation; live lead storage requires the Supabase configuration above.
