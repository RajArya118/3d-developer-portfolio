/**
 * Secure backend contact handler (compatible with Vercel Serverless Functions).
 * Secrets (RESEND_API_KEY, CONTACT_TO_EMAIL) stay strictly on the server and are never
 * exposed to frontend bundles.
 */
interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

interface ApiRequest {
  method?: string;
  body?: ContactPayload;
}

interface ApiResponse {
  status: (code: number) => ApiResponse;
  json: (data: Record<string, unknown>) => void;
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, subject, message } = req.body || {};

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: 'All fields (name, email, subject, message) are required.' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Invalid email address.' });
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const recipientEmail = process.env.CONTACT_TO_EMAIL;

  if (!resendApiKey || !recipientEmail) {
    return res.status(503).json({
      error:
        'Contact email service is not configured on the server yet. Set RESEND_API_KEY and CONTACT_TO_EMAIL in server environment variables.',
    });
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>',
        to: [recipientEmail],
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
      }),
    });

    if (!response.ok) {
      return res.status(502).json({ error: 'Failed to deliver message via email provider.' });
    }

    return res.status(200).json({ message: 'Message delivered successfully!' });
  } catch {
    return res.status(500).json({ error: 'Internal server error while sending email.' });
  }
}
