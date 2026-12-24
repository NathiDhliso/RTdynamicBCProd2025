import type { BusinessHealthCheckData } from '@/lib/schemas';

type FieldName = keyof BusinessHealthCheckData;
type Answers = Partial<BusinessHealthCheckData>;

export interface Question {
  name: FieldName;
  label: string;
  kind: 'choice' | 'select' | 'text' | 'textarea';
  /** The values are what the server accepts, so change the labels only. */
  options?: { value: string; label: string }[];
  type?: 'email' | 'tel';
  autoComplete?: string;
  placeholder?: string;
  optional?: boolean;
  /** Asked only when this returns true. */
  when?: (answers: Answers) => boolean;
}

export interface Step {
  title: string;
  questions: Question[];
  when?: (answers: Answers) => boolean;
}

const same = (...values: string[]) => values.map((value) => ({ value, label: value }));
const YES_NO = same('Yes', 'No');

export const ENTITY_TYPES = [
  { value: 'Sole Proprietor', label: 'Sole proprietor' },
  { value: 'Partnership', label: 'Partnership' },
  { value: 'Close Corporation (CC)', label: 'Close corporation' },
  { value: 'Private Company (Pty Ltd)', label: 'Private company (Pty Ltd)' },
  { value: 'Public Company', label: 'Public company' },
  { value: 'Trust', label: 'Trust' },
  { value: 'Non-Profit Organization (NPO)', label: 'Non-profit' },
  { value: 'Other', label: 'Other' },
];

export const STEPS: Step[] = [
  {
    title: 'Your business',
    questions: [
      { name: 'entityType', label: 'What type of business is it?', kind: 'choice', options: ENTITY_TYPES },
      {
        name: 'annualRevenue',
        label: 'What is the annual revenue?',
        kind: 'choice',
        options: [
          { value: 'R0 - R100,000', label: 'Up to R100,000' },
          { value: 'R100,001 - R500,000', label: 'R100,001 to R500,000' },
          { value: 'R500,001 - R1,000,000', label: 'R500,001 to R1 million' },
          { value: 'R1,000,001 - R5,000,000', label: 'R1 million to R5 million' },
          { value: 'R5,000,001 - R20,000,000', label: 'R5 million to R20 million' },
          { value: 'Over R20,000,000', label: 'Over R20 million' },
        ],
      },
      { name: 'companyName', label: 'What is the business called?', kind: 'text', autoComplete: 'organization' },
      {
        name: 'industry',
        label: 'Which industry is it in?',
        kind: 'select',
        options: same(
          'Accounting & Finance',
          'Agriculture & Farming',
          'Automotive',
          'Construction & Real Estate',
          'Consulting & Professional Services',
          'Education & Training',
          'Energy & Utilities',
          'Entertainment & Media',
          'Food & Beverage',
          'Healthcare & Medical',
          'Hospitality & Tourism',
          'Information Technology',
          'Legal Services',
          'Manufacturing',
          'Marketing & Advertising',
          'Non-Profit',
          'Retail & E-commerce',
          'Transportation & Logistics',
          'Other'
        ),
      },
    ],
  },
  {
    title: 'How it runs',
    questions: [
      { name: 'hasEmployees', label: 'Do you have employees?', kind: 'choice', options: YES_NO },
      {
        name: 'employeeCount',
        label: 'How many employees?',
        kind: 'choice',
        options: [
          { value: '1-5', label: '1 to 5' },
          { value: '6-20', label: '6 to 20' },
          { value: '21-50', label: '21 to 50' },
          { value: '51-100', label: '51 to 100' },
          { value: 'Over 100', label: 'Over 100' },
        ],
        when: ({ hasEmployees }) => hasEmployees === 'Yes',
      },
      { name: 'managesStock', label: 'Do you hold stock?', kind: 'choice', options: YES_NO },
      { name: 'dealsForeignCurrency', label: 'Do you deal in foreign currency?', kind: 'choice', options: YES_NO },
    ],
  },
  {
    title: 'Tax and compliance',
    when: ({ entityType }) => entityType === 'Private Company (Pty Ltd)',
    questions: [
      {
        name: 'taxComplexity',
        label: 'How complex is your tax?',
        kind: 'choice',
        options: [
          { value: 'Simple', label: 'Simple: basic tax returns' },
          { value: 'Moderate', label: 'Moderate: some complexity' },
          { value: 'Complex', label: 'Complex: several tax obligations' },
        ],
      },
      {
        name: 'auditRequirements',
        label: 'Do you need an audit?',
        kind: 'choice',
        options: [
          { value: 'Required', label: 'Yes, every year' },
          { value: 'Voluntary', label: 'It is optional' },
          { value: 'Not Required', label: 'No' },
        ],
      },
      {
        name: 'regulatoryReporting',
        label: 'How much regulatory reporting do you do?',
        kind: 'choice',
        options: [
          { value: 'Minimal', label: 'Minimal' },
          { value: 'Standard', label: 'Standard' },
          { value: 'Extensive', label: 'Extensive' },
        ],
      },
    ],
  },
  {
    title: 'What you want, and where to reply',
    questions: [
      {
        name: 'primaryGoal',
        label: 'What is your main goal?',
        kind: 'choice',
        options: [
          { value: 'Improve Financial Management', label: 'Manage money better' },
          { value: 'Ensure Tax Compliance', label: 'Get tax compliant' },
          { value: 'Reduce Accounting Costs', label: 'Reduce accounting costs' },
          { value: 'Prepare for Growth/Investment', label: 'Prepare for growth or investment' },
          { value: 'Streamline Business Processes', label: 'Simplify how we work' },
          { value: 'Get Strategic Business Advice', label: 'Get business advice' },
          { value: 'Other', label: 'Something else' },
        ],
      },
      {
        name: 'businessChallenges',
        label: 'What is your biggest challenge right now?',
        kind: 'textarea',
        placeholder: 'For example: we are behind on VAT, or we do not know which jobs make money',
        optional: true,
      },
      { name: 'contactName', label: 'Your name', kind: 'text', autoComplete: 'name' },
      { name: 'email', label: 'Email address', kind: 'text', type: 'email', autoComplete: 'email' },
      { name: 'phoneNumber', label: 'Phone number', kind: 'text', type: 'tel', autoComplete: 'tel' },
    ],
  },
];

export const stepsFor = (answers: Answers) => STEPS.filter((step) => step.when?.(answers) ?? true);

/** The answers to send: only questions that were asked, in the shape the server expects. */
export const answersToSend = (answers: Answers): BusinessHealthCheckData => {
  const result = {} as BusinessHealthCheckData;
  for (const step of STEPS) {
    for (const question of step.questions) {
      const asked = (step.when?.(answers) ?? true) && (question.when?.(answers) ?? true);
      result[question.name] = asked ? (answers[question.name] ?? '').trim() : '';
    }
  }
  // The server needs at least 10 characters here
  result.businessChallenges = `Main challenge: ${result.businessChallenges || 'not given'}`;
  return result;
};
