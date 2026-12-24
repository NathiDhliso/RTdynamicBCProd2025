import { z } from 'zod';

// These rules match the ones on the server (aws-lambda-backend/functions/*/validation.js),
// so a form that passes here is not turned away after it has been filled in.

const required = (message: string) => z.string().trim().min(1, message);
const email = z
  .string()
  .trim()
  .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Enter an email address we can reply to, such as name@company.co.za.');

export const consultationSchema = z.object({
  topic: z.string(),
  name: required('Enter your name so we know who to reply to.').max(100, 'Use 100 characters or fewer.'),
  email,
  note: z.string().max(1800, 'Use 1,800 characters or fewer.'),
});

export const businessHealthCheckSchema = z.object({
  // Step 1: company
  entityType: required('Choose the type of business.'),
  annualRevenue: required('Choose the closest range.'),
  companyName: required('Enter the name of the business.').max(200, 'Use 200 characters or fewer.'),
  industry: required('Choose the closest industry.'),

  // Step 2: operations
  hasEmployees: required('Choose yes or no.'),
  employeeCount: required('Choose the number of employees.'),
  managesStock: required('Choose yes or no.'),
  dealsForeignCurrency: required('Choose yes or no.'),

  // Step 3: compliance, private companies only
  taxComplexity: required('Choose the closest match.'),
  auditRequirements: required('Choose the closest match.'),
  regulatoryReporting: required('Choose the closest match.'),

  // Step 4: goals and contact
  primaryGoal: required('Choose your main goal.'),
  businessChallenges: z.string().max(1000, 'Use 1,000 characters or fewer.'),
  contactName: required('Enter your name.').max(100, 'Use 100 characters or fewer.'),
  email,
  phoneNumber: z
    .string()
    .trim()
    .regex(/^\+?[0-9\s\-()]{7,20}$/, 'Enter a phone number using digits only, such as 065 892 0000.'),
});

export type ConsultationData = z.infer<typeof consultationSchema>;
export type BusinessHealthCheckData = z.infer<typeof businessHealthCheckSchema>;

/** Turns one field of a schema into a react-hook-form rule. */
export const fieldRule = (field: z.ZodType) => ({
  validate: (value: unknown) => {
    const result = field.safeParse(value ?? ''); // an unanswered choice has no value at all
    return result.success || result.error.issues[0].message;
  },
});
