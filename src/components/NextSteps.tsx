import React from 'react';

const STEPS = [
  {
    title: 'You tell us what you need',
    text: 'Send the short form or call. We reply within 24 hours.',
  },
  {
    title: 'We talk it through, free',
    text: 'We ask how your business runs, what is outstanding and what you want to achieve.',
  },
  {
    title: 'You get a scope and a price',
    text: 'Fees depend on the size and complexity of the work. You decide whether to go ahead.',
  },
];

const NextSteps: React.FC = () => (
  <>
    <div className="section-top">
      <h2>What happens after you contact us</h2>
      <p>You will know the scope and the price before any paid work starts.</p>
    </div>
    <ol className="grid gap-x-10 gap-y-7 md:grid-cols-3">
      {STEPS.map(({ title, text }) => (
        <li key={title} className="border-t-2 border-navy pt-5">
          <h3>{title}</h3>
          <p className="mt-2 text-navy-soft">{text}</p>
        </li>
      ))}
    </ol>
  </>
);

export default NextSteps;
