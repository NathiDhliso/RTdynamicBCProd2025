import { receive } from './_lib/receive.js';
import { consultationSchema } from '../src/lib/schemas.js';

export const POST = receive((data) => {
  const result = consultationSchema.safeParse(data);
  if (!result.success) return { problems: result.error.issues.map(({ message }) => message) };

  const { topic, name, email, note } = result.data;
  const subject = topic || 'Not sure yet';
  return {
    enquiry: {
      subject: `Free consultation: ${subject}`,
      from: { name, address: email },
      text: `Name: ${name}
Email: ${email}
Help needed with: ${subject}

${note.trim() || 'No note was added.'}

Reply to this email to answer ${name}.`,
    },
  };
});
