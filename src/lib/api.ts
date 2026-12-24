/** An error whose message is written for the visitor and safe to show on the page. */
export class SubmitError extends Error {}

const TIMEOUT_MS = 45_000; // longer than the server is allowed to take, see vercel.json

/** Sends a form to our own server in /api. Throws a SubmitError if it did not arrive. */
export const submitForm = async (path: string, payload: unknown): Promise<void> => {
  let response: Response;
  try {
    response = await fetch(path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch (error) {
    console.error('Form could not be sent:', error);
    throw new SubmitError(
      'We could not send this. Check your internet connection and try again. Your answers are still here.'
    );
  }

  const result = await response.json().catch(() => null);
  if (response.ok && result?.sent === true) return;

  console.error('Form was not accepted:', response.status);
  throw new SubmitError(result?.message ?? 'Something went wrong on our side and this was not sent. Please try again.');
};
