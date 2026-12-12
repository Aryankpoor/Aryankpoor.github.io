import { fetchResumePdf } from '../src/server/resume';

type Request = { method?: string };
type Response = {
  status(code: number): Response;
  setHeader(name: string, value: string): void;
  end(body?: Uint8Array | string): void;
};

export default async function handler(req: Request, res: Response) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    res.status(405).end('Method not allowed.');
    return;
  }

  const result = await fetchResumePdf();
  if (!result.body) {
    res.status(result.status).end(result.status === 503 ? 'Resume download is not configured.' : 'Resume is temporarily unavailable.');
    return;
  }

  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', 'attachment; filename="Aryan-Kapoor-Resume.pdf"');
  res.setHeader('Cache-Control', 'private, no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.status(200).end(req.method === 'HEAD' ? undefined : result.body);
}
