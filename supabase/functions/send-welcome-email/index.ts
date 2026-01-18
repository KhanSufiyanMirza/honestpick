// Setup type definitions for built-in Supabase Runtime APIs
import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY')!
const handler = async (req: Request): Promise<Response> => {
    if (req.method === "OPTIONS") {
        return new Response("ok", { headers: { "Access-Control-Allow-Origin": "*" } });
    }

    try {
        const payload = await req.json();

        // Webhook payload handling
        // Supabase Database Webhooks send the record in `record`
        const { record } = payload;
        const email = record?.email;

        if (!email) {
            return new Response(JSON.stringify({ error: "No email provided" }), {
                status: 400,
                headers: { "Content-Type": "application/json" },
            });
        }

        console.log(`Sending welcome email to ${email}`);

        const res = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${RESEND_API_KEY}`,
            },
            body: JSON.stringify({
                from: "HonestPicks <onboarding@resend.dev>", // TODO: Update with user's verified domain
                to: [email],
                subject: "Welcome to HonestPicks!",
                html: `
<!DOCTYPE html>
<html>
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background-color: #000; padding: 20px; border-radius: 8px 8px 0 0; text-align: center; }
    .header h1 { color: #fff; margin: 0; font-size: 24px; }
    .content { background-color: #fafafa; padding: 30px; border-radius: 0 0 8px 8px; border: 1px solid #eee; }
    .btn { display: inline-block; background-color: #000; color: #fff; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold; margin-top: 20px; }
    .footer { text-align: center; margin-top: 20px; font-size: 12px; color: #888; }
  </style>
</head>
<body>
  <div class="header">
    <h1>HonestPicks</h1>
  </div>
  <div class="content">
    <h2>Welcome to HonestPicks!</h2>
    <p>Thanks for joining. We're on a mission to find the best products so you don't have to.</p>
    <p>Every week, you'll receive a curated list of high-quality finds, honest reviews, and hidden gems.</p>
    <p>Talk soon,</p>
    <p><strong>The HonestPicks Team</strong></p>
  </div>
  <div class="footer">
    <p>&copy; ${new Date().getFullYear()} HonestPicks. All rights reserved.</p>
  </div>
</body>
</html>
        `,
            }),
        });

        const data = await res.json();

        return new Response(JSON.stringify(data), {
            status: 200,
            headers: { "Content-Type": "application/json" },
        });
    } catch (error) {
        return new Response(JSON.stringify({ error: (error as Error).message }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
        });
    }
};
Deno.serve(handler)