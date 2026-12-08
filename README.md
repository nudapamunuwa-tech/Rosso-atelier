# Rosso Atelier
Independent Ferrari-inspired catalogue and enquiry platform. No authorization, actual inventory, showroom or testimonials are represented as verified.

## Run
Node 20+; `npm install`, copy `.env.example` to `.env.local`, then `npm run dev`. Visit http://localhost:3000. Production: `npm run build` and `npm start`, or deploy to a Next.js hosting provider.

## Configure
1. Create Supabase project; run schema.sql once in SQL editor. Set server URL and service role key (never expose this key), public URL and anon key. Generate a random RATE_LIMIT_SALT. Disable public signup; manually create and confirm administrator account with ADMIN_EMAIL.
2. Verify a sending domain in Resend. Set RESEND_API_KEY, EMAIL_FROM (verified sender) and ADMIN_EMAIL. Enquiries are stored before email delivery; dashboard displays failed/pending notifications for manual follow-up. No automatic retry worker is included.
3. Add actual verified WhatsApp number (international digits), social profile URL and Google Maps location URL. Replace showroom copy with verified address, hours, and contact details. Add legal privacy/retention and newsletter unsubscribe policy before public launch. Newsletter currently records consented requests for manual management, not a mailing-list integration.
4. Supply licensed WebP photographs in public/media: hero.webp, showroom.webp, and each model slug (see app/data.ts) with suffix -exterior.webp, -rear.webp, -interior.webp. No photographs supplied; the UI uses dark fallback panels until assets are installed. The studio switches views, zooms and changes ambient colour; it is not a true 3D or paint simulation.
5. Verify model specs against manufacturer model pages, add verified stock, permissions for testimonials, legal notices and accessibility review. Configure host-side IP rate limits/bot protection, backups, monitoring and mail retries before launch. The included database rate limit is per email, not a complete abuse defense. Test all routes, form validation, failed email, unauthorized access and mobile layouts in staging.

## Scope
Next.js/React/TypeScript, custom responsive CSS, GSAP, Supabase, Resend. Seven detail routes, request flows, secured polling admin dashboard. No Three.js model, Tailwind, Framer Motion, verified pre-owned stock, live appointment scheduling or payment system. Appointment requests require manual confirmation. Not deployed or runtime-tested in this environment.
