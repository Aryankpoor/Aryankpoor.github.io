import { deliverContactMessage } from '../../src/server/contact';

type Event = { httpMethod: string; body: string | null };

export const handler = async (event: Event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ error: 'Method not allowed.' }) };
  }

  let body: unknown;
  try {
    body = JSON.parse(event.body || '{}');
  } catch {
    return { statusCode: 400, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ error: 'Please check the form and try again.' }) };
  }

  const result = await deliverContactMessage(body);
  return {
    statusCode: result.status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
    body: JSON.stringify(result.error ? { error: result.error } : { message: result.message }),
  };
};
