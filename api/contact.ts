import { deliverContactMessage } from '../src/server/contact';

type Request = { method?: string; body?: unknown };
type Response = {
  status(code: number): Response;
  json(payload: Record<string, string>): void;
};

export default async function handler(req: Request, res: Response) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed.' });
  const result = await deliverContactMessage(req.body);
  return res.status(result.status).json(result.error ? { error: result.error } : { message: result.message });
}
