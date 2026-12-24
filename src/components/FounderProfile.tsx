import React from 'react';
import type { FOUNDERS } from '@/lib/founders';

interface FounderProps {
  founder: (typeof FOUNDERS)[number];
}

export const FounderPortrait: React.FC<FounderProps> = ({ founder }) => (
  <img
    src={founder.image}
    alt={founder.name}
    width={800}
    height={1000}
    className="aspect-[4/5] w-full object-cover"
  />
);

/** One founder in full: portrait on the left line of the grid, record on the right. */
const FounderProfile: React.FC<FounderProps> = ({ founder }) => (
  <li className="grid-12 border-t border-navy-rule pt-12 lg:pt-16">
    <div className="max-lg:max-w-[440px] lg:col-span-4">
      <FounderPortrait founder={founder} />
    </div>
    <div className="col-main">
      <h2>{founder.name}</h2>
      <p className="lead mt-3">CA(SA), {founder.title}</p>
      <dl className="mt-10 border-b border-navy-rule lg:mt-12">
        {[...founder.summary, ...founder.details].map(({ label, text }) => (
          <div key={label} className="grid gap-x-8 gap-y-1 border-t border-navy-rule py-[18px] sm:grid-cols-[2fr_5fr]">
            <dt className="small sm:pt-0.5">{label}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
      <a
        href={founder.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="link mt-8 inline-block py-1"
      >
        {founder.name.split(' ')[0]} on LinkedIn
      </a>
    </div>
  </li>
);

export default FounderProfile;
