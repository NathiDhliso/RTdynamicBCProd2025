import { receive } from './_lib/receive.js';
import { answersToSend, stepsFor } from '../src/lib/healthCheck.js';
import { calculateQuote } from '../src/lib/quote.js';
import { businessHealthCheckSchema, type BusinessHealthCheckData } from '../src/lib/schemas.js';

export const POST = receive((data) => {
  const given = (typeof data === 'object' && data !== null ? data : {}) as Partial<BusinessHealthCheckData>;
  const problems: string[] = [];
  const sections: string[] = [];

  for (const step of stepsFor(given)) {
    const lines: string[] = [];
    for (const { name, label, options, when } of step.questions) {
      if (when && !when(given)) continue;
      const result = businessHealthCheckSchema.shape[name].safeParse(given[name] ?? '');
      const choice = options?.find(({ value }) => value === given[name]);
      if (!result.success) problems.push(result.error.issues[0].message);
      else if (options && !choice) problems.push(`Choose one of the answers to "${label}".`);
      else lines.push(`${label}\n  ${choice?.label ?? (result.data.trim() || 'Not answered')}`);
    }
    sections.push(`${step.title.toUpperCase()}\n\n${lines.join('\n')}`);
  }
  if (problems.length > 0) return { problems };

  const answers = answersToSend(given);
  const quote = calculateQuote(answers).quote.toLocaleString('en-US');
  return {
    enquiry: {
      subject: `Business Health Check: ${answers.companyName}`,
      from: { name: answers.contactName, address: answers.email },
      text: `${sections.join('\n\n')}

ESTIMATED QUOTE: R${quote}
Worked out from the answers. The visitor has not seen it.

Reply to this email to answer ${answers.contactName}.`,
    },
  };
});
