# T-Healthcare — Owner Administrator Guide

Production website: https://www.t-healthcare.co.za  
Administrator portal: https://www.t-healthcare.co.za/portal.html  
Administrator email: info@t-healthcare.co.za

## First-time account setup
1. Open the Administrator portal using the link above.
2. Expand **First-time administrator setup**.
3. Use the authorised email shown on screen: info@t-healthcare.co.za.
4. Create a strong password of at least 12 characters and keep it private.
5. Submit the form, then open the verification email sent to info@t-healthcare.co.za.
6. Complete email verification. Return to the portal and sign in with the same email and password.

Only info@t-healthcare.co.za is authorised. Other email addresses cannot register as administrators. Do not share the password or verification link.

## Important one-time Supabase setting
Before first registration, the Supabase project's Authentication → URL Configuration must have:
- Site URL: https://www.t-healthcare.co.za
- Allowed Redirect URL: https://www.t-healthcare.co.za/portal.html

Keep email confirmation enabled. If the verification message does not arrive, the project needs a working custom SMTP sender configured in Supabase Auth.

## Using the dashboard
- **Overview:** quick counts for patients, appointments, outstanding sales and low stock.
- **Appointments:** review incoming public booking requests, add appointments and confirm requests.
- **Patients:** add patient contact and funding details.
- **Visits:** create a visit record linked to a patient.
- **Medications:** record medication information linked to a patient.
- **Stock:** add stock items, prices and quantities.
- **Sales:** record sales, payment method and whether payment has been received.

Use **Sign out** when finished, especially on a shared computer. Enter only information the practice is authorised to collect and protect.

## File uploads
The current portal is a records-entry dashboard. It does not yet include a file/image/document upload area. Do not expect to upload scans, prescriptions or other attachments through the current dashboard.

## Privacy and clinical readiness
This is an initial practice-management portal, not a certified electronic medical record system. Before entering identifiable health information, the practice should complete its POPIA and lawful-processing assessment, access/retention/backup procedures, and an independent clinical/security review.
