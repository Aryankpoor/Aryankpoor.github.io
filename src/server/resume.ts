const maxResumeBytes = 8 * 1024 * 1024;

export async function fetchResumePdf(): Promise<{ status: number; body?: Uint8Array }> {
  const source = process.env.RESUME_FILE_URL;
  if (!source) return { status: 503 };

  let url: URL;
  try {
    url = new URL(source);
  } catch {
    return { status: 503 };
  }
  if (url.protocol !== 'https:') return { status: 503 };

  try {
    const response = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(15000) });
    if (!response.ok || !response.headers.get('content-type')?.toLowerCase().includes('application/pdf')) {
      return { status: 502 };
    }
    const length = Number(response.headers.get('content-length') || 0);
    if (length > maxResumeBytes) return { status: 413 };
    const bytes = new Uint8Array(await response.arrayBuffer());
    if (bytes.length > maxResumeBytes) return { status: 413 };
    if (new TextDecoder().decode(bytes.slice(0, 5)) !== '%PDF-') return { status: 502 };
    return { status: 200, body: bytes };
  } catch {
    return { status: 502 };
  }
}
