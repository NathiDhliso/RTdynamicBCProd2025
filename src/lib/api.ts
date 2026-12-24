/** An error whose message is written for the visitor and safe to show on the page. */
export class SubmitError extends Error {}

const TIMEOUT_MS = 45_000; // leaves room for a cold start on the server

const apiBaseUrl = (): string => {
  const configured = import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_API_URL;
  if (!configured?.trim()) {
    if (import.meta.env.DEV) return 'http://localhost:3001';
    throw new Error('API base URL is not configured. Set VITE_API_BASE_URL in the hosting environment.');
  }
  return window.location.protocol === 'https:' ? configured.replace('http://', 'https://') : configured;
};

/** Sends a form to the server. Throws a SubmitError if it did not arrive. */
export const submitForm = async (path: string, payload: unknown): Promise<void> => {
  const url = `${apiBaseUrl()}${path}`;
  let response: Response;
  try {
    response = await fetch(url, {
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

  if (response.ok) return;

  const result = await response.json().catch(() => null);
  console.error('Form was not accepted:', response.status, result);
  const reasons = Array.isArray(result?.details)
    ? result.details.map((detail: { message?: string }) => detail.message).filter(Boolean)
    : [];
  throw new SubmitError(
    reasons.length > 0
      ? `We could not accept this: ${reasons.join('. ')}. Please change it and try again.`
      : 'Something went wrong on our side and this was not sent. Please try again.'
  );
};
