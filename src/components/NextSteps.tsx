import React from 'react';

const STEPS = [
  {
    title: 'You tell us what you need',
    text: 'Send the short form or call. We reply within 24 hours.',
  },
  {
    title: 'We talk it through',
    text: 'We ask how your business runs, what is outstanding and what you want to achieve.',
  },
  {
    title: 'You get a scope and a price',
    text: 'Fees depend on the size and complexity of the work. You decide whether to go ahead.',
  },
];

const NextSteps: React.FC = () => (
  <>
    <div className="grid-12 !gap-y-7 lg:items-baseline">
      <h2 className="col-lead">How we begin</h2>
      <p className="lead col-main max-w-[34em]">
        You will know the scope and the price before any paid work starts.
      </p>
    </div>
    <ol className="mt-[clamp(48px,6vw,96px)] grid gap-x-[clamp(20px,2.2vw,32px)] md:grid-cols-3">
      {STEPS.map(({ title, text }) => (
        <li key={title} className="border-t border-navy-line py-8 md:pb-0 md:pr-6">
          <h3>{title}</h3>
          <p className="mt-4 max-w-[24em] text-navy-soft">{text}</p>
        </li>
      ))}
    </ol>
  </>
);

export default NextSteps;
