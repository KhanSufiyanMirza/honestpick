-- Assumes you have deployed the function and have the URL.
-- Replace 'YOUR_FUNCTION_URL' with the actual URL (e.g., https://<project-ref>.supabase.co/functions/v1/send-welcome-email)
-- You also need to pass the Service Role Key in the header if your function requires Auth, 
-- BUT for Database Webhooks, Supabase manages the auth mostly, or we assume public/internal.
-- Actually, connecting via the Dashboard's "Database Webhooks" UI is often easier than raw SQL for net_http,
-- but here is how to create a Trigger using pg_net if enabled, or the new native webhooks.

-- OPTION 1: Using the Supabase Dashboard (Recommended)
-- 1. Go to Database > Webhooks.
-- 2. Create a new Webhook.
-- 3. Table: public.newsletter_subscribers
-- 4. Event: INSERT
-- 5. Type: Supabase Edge Function
-- 6. Select "send-welcome-email"

-- OPTION 2: Using SQL (Trigger) - Requires pg_net extension
-- enable_extension 'pg_net';

-- This is robust but complicated to set up via raw SQL without knowing the project ref/secret.
-- For now, please use the Dashboard.
