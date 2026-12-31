# T-Healthcare Production — Supabase

Project: T-Healthcare Production  
Project ref: lvooxyzuahgphimdygrh  
API URL: https://lvooxyzuahgphimdygrh.supabase.co  
Region: London, UK (eu-west-2)  
Dashboard: https://supabase.com/dashboard/project/lvooxyzuahgphimdygrh

## Completed
- Nine database tables created with Row Level Security enabled.
- Public appointment form stores the minimum booking details and opens WhatsApp for confirmation. Free-text medical notes are not copied to the database.
- Admin portal connects to Supabase Auth and live tables for appointments, patients, visits, medications, stock and sales.
- Only info@t-healthcare.co.za is permitted to register. A database trigger assigns the trusted admin role only after email confirmation. Other addresses are blocked.
- Browser code contains only the publishable key, never a service-role key.

## First admin login — no manual invitation
1. The production domain is https://www.t-healthcare.co.za (the apex https://t-healthcare.co.za redirects to www). The active Vercel project is t-healthcare, connected to silvermatambo-lgtm/t-healthcare.
2. Open portal.html and expand First-time administrator setup.
3. Create a strong password of at least 12 characters.
4. Confirm the verification email delivered to info@t-healthcare.co.za.
5. Return to portal.html and sign in.

Email verification is still required to prove mailbox ownership; it is not a manual dashboard invitation. Do not disable email confirmation. If the project cannot send mail to this address, configure a trusted SMTP sender in Supabase Auth.

## Vercel
Set Supabase Authentication → URL Configuration Site URL to the final HTTPS domain and add https://www.t-healthcare.co.za/portal.html to allowed redirect URLs. Deploy the repository root with Framework Preset Other. The project URL and publishable key are in supabase-config.js.

## Security / readiness
RLS is enabled on all nine public tables and the latest Supabase security check reported no findings. This portal is an initial practice-management interface, not a certified electronic medical record system. Before storing identifiable health data, complete the practice's POPIA assessment, lawful-processing review, retention and backup procedures, and an independent clinical/security review. This build does not certify regulatory compliance.
