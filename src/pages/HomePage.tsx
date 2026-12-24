import React from 'react';
import { Link } from 'react-router-dom';
import ContactSection from '@/components/ContactSection';
import FounderProfile from '@/components/FounderProfile';
import HealthCheckStart from '@/components/HealthCheckStart';
import NextSteps from '@/components/NextSteps';
import { useConsultationLink } from '@/hooks/useConsultationLink';
import { FOUNDERS } from '@/lib/founders';
import { CONTACT, CTA, SERVICES } from '@/lib/site';

const FACTS = [
  { label: 'Led by', value: 'Two chartered accountants, CA(SA)' },
  { label: 'Experience from', value: 'Deloitte and Standard Bank' },
  { label: 'First consultation', value: 'Free' },
  { label: 'We reply', value: 'Within 24 hours' },
];

const QUESTIONS = [
  {
    question: 'Is the first consultation really free?',
    answer:
      'Yes. We use it to understand what you need. If there is paid work to do, we discuss the scope and price with you first.',
  },
  {
    question: 'What will it cost after that?',
    answer:
      'Fees depend on the scope and complexity of the work. We give you clear pricing once we understand your needs.',
  },
  {
    question: 'My returns or records are behind. Can you still help?',
    answer:
      'Yes, tell us where things stand. We start by working out what is outstanding, then agree with you what to tackle first.',
  },
  {
    question: 'Is my business too small?',
    answer:
      'No. We work with sole proprietors, partnerships, close corporations, private and public companies, trusts and non-profits.',
  },
  {
    question: 'Are you registered with SAICA?',
    answer:
      'Yes. Both founders are chartered accountants and members of the South African Institute of Chartered Accountants.',
  },
  {
    question: 'What do you do with my details?',
    answer:
      'We use them to reply to you and provide our services. We do not sell them or share them without your consent.',
  },
];

/** "External audits, internal audits", leaving names such as VAT and SARS as they are. */
const asSentence = (items: readonly string[]) =>
  items
    .map((item, index) => (index > 0 && /^[A-Z][a-z]/.test(item) ? item[0].toLowerCase() + item.slice(1) : item))
    .join(', ');

const HomePage: React.FC = () => {
  const consultationLink = useConsultationLink();

  return (
    <>
      <section className="flex flex-col md:min-h-[calc(100svh-77px)]">
        <div className="wrap flex flex-1 flex-col justify-center py-12 md:py-16">
          <h1 className="max-w-[13.5em]">Chartered accountants for your audit, tax and next big decision</h1>
          <p className="mt-6 max-w-[35em] text-[1.08rem] text-navy-soft md:text-[1.2rem]">
            RT Dynamic handles audits, SARS compliance and financial planning for South African businesses.
            Tell us what you are dealing with, and the first consultation is free.
          </p>
          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row">
            <Link to={consultationLink()} className="btn">{CTA.consultation}</Link>
            <Link to="/#health-check" className="btn btn-outline">{CTA.healthCheck}</Link>
          </div>
          <p className="mt-5 text-base text-navy-soft">
            Prefer to talk? Call{' '}
            <a href={CONTACT.phone.href} className="font-medium text-navy underline">{CONTACT.phone.label}</a>,{' '}
            {CONTACT.hours}.
          </p>
        </div>
        <div className="border-t border-navy-rule bg-navy-pale">
          <dl className="wrap grid grid-cols-2 md:grid-cols-4">
            {FACTS.map(({ label, value }) => (
              <div
                key={label}
                className="border-navy-rule py-3.5 pr-3 max-md:[&:nth-child(n+3)]:border-t md:py-6 md:pr-6 md:[&:not(:first-child)]:border-l md:[&:not(:first-child)]:pl-6"
              >
                <dt className="text-[0.94rem] text-navy-soft">{label}</dt>
                <dd className="mt-0.5 font-medium leading-snug">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="services" className="section border-t border-navy-rule">
        <div className="wrap">
          <div className="section-top">
            <h2>What do you need sorted out?</h2>
            <p>
              Choose the closest match. If it is more than one, or none of these,{' '}
              <Link to={consultationLink()} className="link">just tell us</Link>.
            </p>
          </div>
          <ul className="border-b border-navy-rule">
            {SERVICES.map((service) => (
              <li
                key={service.id}
                className="grid gap-x-14 gap-y-2 border-t border-navy-rule py-6 md:grid-cols-[5fr_7fr] md:py-[30px]"
              >
                <h3 className="text-2xl">
                  <Link to={`/services#${service.id}`} className="underline-offset-[6px] hover:underline">
                    {service.title}
                  </Link>
                </h3>
                <div className="items-baseline justify-between gap-8 md:flex">
                  <div>
                    <p className="text-[1.1rem] font-medium">{service.situation}</p>
                    <p className="mt-1 text-navy-soft">{asSentence(service.includes)}</p>
                  </div>
                  <Link
                    to={consultationLink(service.id)}
                    className="link inline-block flex-none whitespace-nowrap py-2.5 md:py-0"
                  >
                    {service.ask}
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="team" className="section !bg-navy-ground">
        <div className="wrap">
          <div className="section-top">
            <h2>You deal with chartered accountants</h2>
            <p>
              Between them, our founders have worked in audit, banking, telecommunications, mining, aviation,
              manufacturing and the public sector. <Link to="/about" className="link">More about us</Link>
            </p>
          </div>
          <ul className="grid gap-14 lg:grid-cols-2">
            {FOUNDERS.map((founder) => (
              <FounderProfile key={founder.name} founder={founder} />
            ))}
          </ul>
          <div className="mt-12 flex flex-col gap-x-7 gap-y-4 border-t border-navy-rule pt-7 sm:flex-row sm:items-center">
            <img src="/affiliations/saica.webp" alt="SAICA" width={459} height={144} className="h-[46px] w-auto self-start" />
            <p className="text-navy-soft">
              Both founders are members of the South African Institute of Chartered Accountants.
            </p>
            <Link to={consultationLink()} className="btn flex-none sm:ml-auto">{CTA.consultation}</Link>
          </div>
        </div>
      </section>

      <section id="process" className="section">
        <div className="wrap">
          <NextSteps />
          <div className="mt-16">
            <HealthCheckStart />
          </div>
        </div>
      </section>

      <section id="faq" className="section !pt-0">
        <div className="wrap grid gap-x-14 gap-y-8 md:grid-cols-[5fr_7fr]">
          <h2>Common questions</h2>
          <div className="faq border-b border-navy-rule">
            {QUESTIONS.map(({ question, answer }, index) => (
              <details key={question} open={index === 0} className="border-t border-navy-rule">
                <summary>{question}</summary>
                <p className="pb-6 pr-10 text-navy-soft">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
};

export default HomePage;
