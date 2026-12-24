import React from 'react';
import { Link } from 'react-router-dom';
import ContactSection from '@/components/ContactSection';
import FounderProfile from '@/components/FounderProfile';
import NextSteps from '@/components/NextSteps';
import { useConsultationLink } from '@/hooks/useConsultationLink';
import { FOUNDERS } from '@/lib/founders';
import { CTA } from '@/lib/site';

const AboutPage: React.FC = () => {
  const consultationLink = useConsultationLink();

  return (
    <>
      <section className="wrap page-intro">
        <h1 className="max-w-[13em]">Two chartered accountants who know audit and banking from the inside</h1>
        <p>
          Rabelani Neluheni and Tshephisho Ntsoane founded RT Dynamic in Midrand to help South African
          businesses with audits, tax and financial decisions.
        </p>
        <Link to={consultationLink()} className="btn mt-9">{CTA.consultation}</Link>
      </section>

      <section className="section border-t border-navy-rule">
        <div className="wrap">
          <h2 className="sr-only">Our founders</h2>
          <ul className="grid gap-14 lg:grid-cols-2">
            {FOUNDERS.map((founder) => (
              <FounderProfile key={founder.name} founder={founder} detailed />
            ))}
          </ul>
          <div className="mt-12 flex flex-col gap-x-7 gap-y-4 border-t border-navy-rule pt-7 sm:flex-row sm:items-center">
            <img src="/affiliations/saica.webp" alt="SAICA" width={459} height={144} className="h-[46px] w-auto self-start" />
            <p className="max-w-[40em] text-navy-soft">
              Both founders are members of the South African Institute of Chartered Accountants and work to its
              professional standards.
            </p>
          </div>
        </div>
      </section>

      <section className="section !bg-navy-ground">
        <div className="wrap">
          <NextSteps />
        </div>
      </section>

      <ContactSection />
    </>
  );
};

export default AboutPage;
