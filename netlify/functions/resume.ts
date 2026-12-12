import { fetchResumePdf } from '../../src/server/resume';

type Event = { httpMethod: string };

export const handler = async (event: Event) => {
  if (event.httpMethod !== 'GET' && event.httpMethod !== 'HEAD') {
    return { statusCode: 405, headers: { Allow: 'GET, HEAD' }, body: 'Method not allowed.' };
  }

  const result = await fetchResumePdf();
  if (!result.body) {
    return {
      statusCode: result.status,
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
      body: result.status === 503 ? 'Resume download is not configured.' : 'Resume is temporarily unavailable.',
    };
  }

  return {
    statusCode: 200,
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'attachment; filename="Aryan-Kapoor-Resume.pdf"',
      'Cache-Control': 'private, no-store',
      'X-Content-Type-Options': 'nosniff',
    },
    isBase64Encoded: true,
    body: event.httpMethod === 'HEAD' ? '' : Buffer.from(result.body).toString('base64'),
  };
};
