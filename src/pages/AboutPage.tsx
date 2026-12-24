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
        <h1 className="max-w-[11em]">Two chartered accountants who know audit and banking from the inside</h1>
        <p className="lead mt-8 max-w-[33em] lg:mt-10">
          Rabelani Neluheni and Tshephisho Ntsoane founded RT Dynamic in Midrand to help South African
          businesses with audits, tax and financial decisions.
        </p>
        <Link to={consultationLink()} className="btn mt-10 lg:mt-12">{CTA.consultation}</Link>
      </section>

      <section className="section section-pale !pt-0">
        <div className="wrap">
          <ul className="grid gap-[clamp(72px,9vw,136px)] pt-[clamp(72px,9vw,136px)] [&>li:first-child]:border-t-0 [&>li:first-child]:pt-0">
            {FOUNDERS.map((founder) => (
              <FounderProfile key={founder.name} founder={founder} />
            ))}
          </ul>
          <div className="grid-12 mt-[clamp(72px,9vw,136px)] !gap-y-6 border-t border-navy-rule pt-12 lg:items-center">
            <img src="/affiliations/saica.webp" alt="SAICA" width={459} height={144} className="h-12 w-auto justify-self-start lg:col-span-5" />
            <p className="lead col-main max-w-[34em]">
              Both founders are members of the South African Institute of Chartered Accountants and work to its
              professional standards.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-navy-ground">
        <div className="wrap">
          <NextSteps />
        </div>
      </section>

      <ContactSection pale />
    </>
  );
};

export default AboutPage;
