import { deliver, reasonFor, type Enquiry } from './mail.js';

/** Either an enquiry to send, or what the visitor has to change first. */
export type Checked = { enquiry: Enquiry } | { problems: string[] };

const LIMIT = 5;
const WINDOW_MS = 10 * 60 * 1000;
const recentByVisitor = new Map<string, number[]>();

/** Slows down anyone using the form to flood the mailbox. Kept in memory, so it is a brake and not a lock. */
const recentFrom = (visitor: string) => {
  const cutoff = Date.now() - WINDOW_MS;
  for (const [key, times] of recentByVisitor) {
    const recent = times.filter((time) => time > cutoff);
    if (recent.length > 0) recentByVisitor.set(key, recent);
    else recentByVisitor.delete(key);
  }
  return recentByVisitor.get(visitor) ?? [];
};

const isOwnSite = (request: Request) => {
  const origin = request.headers.get('origin');
  return !!origin && URL.canParse(origin) && new URL(origin).host === request.headers.get('host');
};

const refuse = (status: number, message?: string) => Response.json({ message }, { status });

/** Handles one form. Answers "sent" only after the mail server has accepted the enquiry. */
export const receive = (check: (data: unknown) => Checked) => async (request: Request): Promise<Response> => {
  if (!isOwnSite(request)) return refuse(403);

  const data: unknown = await request.json().catch(() => null);
  const checked = check(data);
  if ('problems' in checked) {
    return refuse(400, ['We could not accept this.', ...new Set(checked.problems)].join(' '));
  }

  const visitor = request.headers.get('x-real-ip') ?? 'unknown';
  const recent = recentFrom(visitor);
  if (recent.length >= LIMIT) {
    return refuse(429, 'We already have several messages from your connection. Please wait ten minutes and try again.');
  }

  try {
    await deliver(checked.enquiry);
  } catch (error) {
    console.error('Enquiry NOT delivered:', reasonFor(error));
    return refuse(502);
  }
  recentByVisitor.set(visitor, [...recent, Date.now()]);
  return Response.json({ sent: true });
};
