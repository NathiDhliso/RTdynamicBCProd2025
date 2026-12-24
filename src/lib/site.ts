/** Facts, links and wording shared across the site. Change them here once. */

export const CONTACT = {
  phone: { label: '065 892 0000', href: 'tel:+27658920000' },
  secondPhone: { label: '069 576 0121', href: 'tel:+27695760121' },
  email: { label: 'info@rtdynamicbc.co.za', href: 'mailto:info@rtdynamicbc.co.za' },
  address: {
    label: '1 Diagonal Street, Midrand',
    href: 'https://www.google.com/maps/search/?api=1&query=1+Diagonal+Street%2C+Midrand%2C+South+Africa',
  },
  hours: 'Mon–Fri 8am–6pm, Sat 9am–2pm',
} as const;

/** The two calls to action, worded the same way everywhere. */
export const CTA = {
  consultation: 'Get a free consultation',
  healthCheck: 'Take the Business Health Check',
} as const;

export const SERVICES = [
  {
    id: 'audit',
    title: 'Financial Auditing',
    situation: 'You need audited financials, or want to find problems before an auditor does.',
    description:
      'We carry out external and internal audits, review your compliance and assess where the business is exposed. Audit work is led by Rabelani Neluheni, CA(SA), whose background includes Deloitte South Africa.',
    includes: ['External audits', 'Internal audits', 'Compliance reviews', 'Risk assessments'],
    ask: 'Talk to us about an audit',
    hint: 'For example: your financial year end, and who needs the audit',
  },
  {
    id: 'tax',
    title: 'Tax Services',
    situation: 'SARS has written to you, a return is due, or you want to plan ahead for tax.',
    description:
      'We prepare and file your returns, handle VAT and help you plan so that you pay what you owe and no more. We have hands-on experience of managing SARS audits.',
    includes: ['Tax planning', 'SARS compliance', 'VAT services', 'Tax optimisation'],
    ask: 'Talk to us about tax',
    hint: 'For example: what SARS sent you, or which return is due',
  },
  {
    id: 'consulting',
    title: 'Business Consulting',
    situation: 'You are growing or investing and need numbers you can base a decision on.',
    description:
      'We build the financial plan, test it against how the business really performs, and talk you through what the numbers say before you commit.',
    includes: ['Business strategy', 'Financial planning', 'Performance analysis', 'Growth consulting'],
    ask: 'Talk to us about a decision',
    hint: 'For example: the decision you need to make, and by when',
  },
  {
    id: 'systems',
    title: 'Financial Systems',
    situation: 'Your books live in spreadsheets, or your software is not doing its job.',
    description:
      'We set up your accounting software, connect it to the systems you already use, and train your team to run it.',
    includes: ['QuickBooks setup', 'System integration', 'Process automation', 'Training and support'],
    ask: 'Talk to us about your systems',
    hint: 'For example: what you use now, and what goes wrong',
  },
] as const;

export type ServiceId = (typeof SERVICES)[number]['id'];
