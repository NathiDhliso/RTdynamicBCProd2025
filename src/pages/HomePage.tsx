import React from 'react';
import { Link } from 'react-router-dom';
import ContactSection from '@/components/ContactSection';
import { FounderPortrait } from '@/components/FounderProfile';
import HealthCheckStart from '@/components/HealthCheckStart';
import NextSteps from '@/components/NextSteps';
import { useConsultationLink } from '@/hooks/useConsultationLink';
import { FOUNDERS } from '@/lib/founders';
import { CTA, SERVICES } from '@/lib/site';

const FACTS = [
  { label: 'Led by', value: 'Two chartered accountants' },
  { label: 'Experience from', value: 'Deloitte and Standard Bank' },
  { label: 'Members of', value: 'SAICA' },
  { label: 'We reply', value: 'Within 24 hours' },
];

const QUESTIONS = [
  {
    question: 'Is there a fee for the first consultation?',
    answer:
      'No, it is free. We use it to understand what you need. If there is paid work to do, we discuss the scope and price with you first.',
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
    question: 'Who do you work with?',
    answer:
      'Private and public companies, trusts, partnerships, close corporations, sole proprietors and non-profits.',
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

const HomePage: React.FC = () => {
  const consultationLink = useConsultationLink();

  return (
    <>
      <section className="flex flex-col lg:min-h-[calc(100svh-89px)]">
        <div className="wrap flex flex-1 flex-col justify-center py-16 md:py-24">
          <h1 className="max-w-[11.2em]">Chartered accountants for audit, tax and your next major decision</h1>
          <p className="lead mt-8 max-w-[33em] lg:mt-10">
            RT Dynamic advises South African businesses on audits, SARS compliance and financial planning. The
            first consultation is free.
          </p>
          <div className="mt-10 flex flex-col gap-x-10 gap-y-6 sm:flex-row sm:items-center lg:mt-12">
            <Link to={consultationLink()} className="btn">{CTA.consultation}</Link>
            <Link to="/#health-check" className="link self-start sm:self-auto">{CTA.healthCheck}</Link>
          </div>
        </div>
        <div className="border-t border-navy-rule bg-navy-ground">
          <dl className="wrap grid grid-cols-2 gap-x-[clamp(20px,2.2vw,32px)] gap-y-7 py-8 lg:grid-cols-4 lg:py-10">
            {FACTS.map(({ label, value }) => (
              <div key={label}>
                <dt className="small">{label}</dt>
                <dd className="mt-1.5 max-w-[15em] leading-snug">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="services" className="section section-pale">
        <div className="wrap">
          <div className="grid-12 !gap-y-7 lg:items-baseline">
            <h2 className="col-lead">What we do</h2>
            <p className="lead col-main max-w-[34em]">
              One audit, one tax matter, or a standing relationship. If you are not sure where your question
              belongs, <Link to={consultationLink()} className="link">tell us</Link> and we will work it out with
              you.
            </p>
          </div>
          <ul className="mt-[clamp(48px,6vw,96px)] border-b border-navy-rule">
            {SERVICES.map((service) => (
              <li key={service.id} className="grid-12 !gap-y-4 border-t border-navy-rule py-9 lg:items-baseline lg:py-12">
                <h3 className="col-lead">
                  <Link
                    to={`/services#${service.id}`}
                    className="decoration-1 underline-offset-[8px] hover:underline"
                  >
                    {service.title}
                  </Link>
                </h3>
                <p className="max-w-[26em] text-navy-soft lg:col-span-4 lg:col-start-6">
                  {service.situation}
                </p>
                <p className="lg:col-span-3 lg:text-right">
                  <Link to={consultationLink(service.id)} className="link inline-block py-1 lg:py-0">
                    {service.ask}
                  </Link>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="team" className="section bg-navy-ground">
        <div className="wrap grid-12 !gap-y-14">
          <div className="col-lead flex flex-col">
            <h2>You deal with chartered accountants</h2>
            <p className="lead mt-8 max-w-[26em]">
              Between them, our founders have worked in audit, banking, telecommunications, mining, aviation,
              manufacturing and the public sector.
            </p>
            <p className="mt-8">
              <Link to="/about" className="link">More about the founders</Link>
            </p>
            <img
              src="/affiliations/saica.webp"
              alt="Members of SAICA, the South African Institute of Chartered Accountants"
              width={459}
              height={144}
              className="mt-12 h-12 w-auto self-start lg:mt-auto"
            />
          </div>
          <ul className="col-main grid grid-cols-2 gap-x-[clamp(16px,2.2vw,32px)]">
            {FOUNDERS.map((founder) => (
              <li key={founder.name}>
                <FounderPortrait founder={founder} />
                <h3 className="mt-6 !text-[clamp(1.25rem,1rem+1vw,1.75rem)]">{founder.name}</h3>
                <p className="small mt-1.5">CA(SA), {founder.title}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="process" className="section section-pale">
        <div className="wrap">
          <NextSteps />
        </div>
      </section>

      <HealthCheckStart />

      <section id="faq" className="section section-pale">
        <div className="wrap grid-12">
          <h2 className="col-lead">Common questions</h2>
          <div className="faq col-main border-b border-navy-rule">
            {QUESTIONS.map(({ question, answer }, index) => (
              <details key={question} open={index === 0} className="border-t border-navy-rule">
                <summary>{question}</summary>
                <p className="max-w-[36em] pb-8 text-navy-soft">{answer}</p>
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
