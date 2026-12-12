const recipient = 'aryankap.hatbox791@simplelogin.fr';

type ContactFields = {
  name: string;
  company: string;
  email: string;
  message: string;
  website: string;
};

function readField(body: Record<string, unknown>, key: keyof ContactFields): string {
  return typeof body[key] === 'string' ? (body[key] as string).trim() : '';
}

export async function deliverContactMessage(value: unknown): Promise<{ status: number; message: string; error?: string }> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return { status: 400, message: '', error: 'Please check the form and try again.' };
  }

  const body = value as Record<string, unknown>;
  const fields: ContactFields = {
    name: readField(body, 'name'),
    company: readField(body, 'company'),
    email: readField(body, 'email'),
    message: readField(body, 'message'),
    website: readField(body, 'website'),
  };

  // Quietly accept bot submissions without sending them.
  if (fields.website) return { status: 200, message: 'Thanks, your message is on its way.' };

  if (
    !fields.name || fields.name.length > 120 ||
    !fields.company || fields.company.length > 160 ||
    !fields.message || fields.message.length > 5000 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email) || fields.email.length > 254
  ) {
    return { status: 400, message: '', error: 'Please complete each field with a valid email address.' };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) {
    return { status: 503, message: '', error: 'The contact form is not configured yet. Please try again later.' };
  }

  const text = [
    fields.message,
    '',
    `Name: ${fields.name}`,
    `Company / designation: ${fields.company}`,
    `Email: ${fields.email}`,
  ].join('\n');

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [recipient],
        reply_to: fields.email,
        subject: 'New message from your portfolio',
        text,
      }),
    });

    if (!response.ok) {
      return { status: 502, message: '', error: 'Your message could not be sent right now. Please try again later.' };
    }
    return { status: 200, message: 'Thanks, your message is on its way.' };
  } catch {
    return { status: 502, message: '', error: 'Your message could not be sent right now. Please try again later.' };
  }
}
