import { createTransport } from 'nodemailer';

export interface Enquiry {
  subject: string;
  /** The body of the email to the business. */
  text: string;
  from: { name: string; address: string };
}

// Nothing the visitor typed goes in here: anyone can enter someone else's address in a form,
// and their words would then arrive from our mailbox.
const CONFIRMATION = {
  subject: 'We have your request | RT Dynamic Business Consulting',
  text: `Thank you for contacting RT Dynamic Business Consulting.

We have your request and will reply within 24 hours.

Need an answer sooner? Call 065 892 0000, Mon–Fri 8am–6pm, Sat 9am–2pm.

If you did not contact us, you can ignore this email.

RT Dynamic Business Consulting
https://www.rtdynamicbc.co.za`,
};

const reasonFor = (error: unknown) => {
  const { code, responseCode, message } = error as { code?: string; responseCode?: number; message?: string };
  return code ? `${code} ${responseCode ?? ''}`.trim() : message;
};

/** Emails an enquiry to the business. Throws unless the mail server accepted it. */
export const deliver = async ({ subject, text, from }: Enquiry): Promise<void> => {
  const { SMTP_PASSWORD, SMTP_HOST, SMTP_PORT, SMTP_USER, ENQUIRIES_TO } = process.env;
  if (!SMTP_PASSWORD) throw new Error('SMTP_PASSWORD is not set, so enquiries cannot be sent.');

  const port = Number(SMTP_PORT || 465);
  const mailbox = SMTP_USER || 'contact@rtdynamicbc.co.za';
  const transport = createTransport({
    host: SMTP_HOST || 'smtpout.secureserver.net',
    port,
    secure: port === 465,
    requireTLS: true,
    auth: { user: mailbox, pass: SMTP_PASSWORD },
    connectionTimeout: 8_000,
    greetingTimeout: 8_000,
    socketTimeout: 12_000,
  });

  await transport.sendMail({
    from: { name: 'RT Dynamic website', address: mailbox },
    to: ENQUIRIES_TO || mailbox,
    replyTo: from,
    subject,
    text,
  });

  // The enquiry has arrived, so a problem from here on must not tell the visitor it failed
  try {
    await transport.sendMail({
      from: { name: 'RT Dynamic Business Consulting', address: mailbox },
      to: from.address,
      headers: { 'Auto-Submitted': 'auto-replied' },
      ...CONFIRMATION,
    });
  } catch (error) {
    console.error('Enquiry delivered, but its confirmation was not sent:', reasonFor(error));
  }
};

export { reasonFor };
