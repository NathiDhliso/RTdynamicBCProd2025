import React from 'react';
import type { FOUNDERS } from '@/lib/founders';

interface FounderProfileProps {
  founder: (typeof FOUNDERS)[number];
  detailed?: boolean;
}

const FounderProfile: React.FC<FounderProfileProps> = ({ founder, detailed = false }) => (
  <li className="grid grid-cols-[112px_1fr] gap-x-[18px] gap-y-2 sm:grid-cols-[210px_1fr] sm:gap-x-7">
    <img
      src={founder.image}
      alt={founder.name}
      width={480}
      height={600}
      className="aspect-[4/5] w-full rounded-[3px] object-cover grayscale"
    />
    <div>
      <h3>{founder.name}, CA(SA)</h3>
      <p className="mt-0.5 text-navy-soft">{founder.title}</p>
      <dl className="mt-1.5 text-base">
        {[...founder.summary, ...(detailed ? founder.details : [])].map(({ label, text }) => (
          <div key={label} className="mt-3">
            <dt className="text-[0.92rem] text-navy-soft">{label}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
      {detailed && (
        <a href={founder.linkedin} target="_blank" rel="noopener noreferrer" className="link mt-4 inline-block py-1.5">
          {founder.name.split(' ')[0]} on LinkedIn
        </a>
      )}
    </div>
  </li>
);

export default FounderProfile;
