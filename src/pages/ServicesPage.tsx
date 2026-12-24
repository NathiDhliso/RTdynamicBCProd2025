import React from 'react';
import { Link } from 'react-router-dom';
import ContactSection from '@/components/ContactSection';
import HealthCheckStart from '@/components/HealthCheckStart';
import { useConsultationLink } from '@/hooks/useConsultationLink';
import { CTA, SERVICES } from '@/lib/site';

const ServicesPage: React.FC = () => {
  const consultationLink = useConsultationLink();

  return (
    <>
      <section className="wrap page-intro">
        <h1 className="max-w-[13em]">Audit, tax, consulting and financial systems</h1>
        <p>
          Use us for one audit or tax matter, or for ongoing support. The first consultation is free, and you
          know the price before any paid work starts.
        </p>
        <Link to={consultationLink()} className="btn mt-9">{CTA.consultation}</Link>
      </section>

      <section className="section border-t border-navy-rule !pt-0">
        <div className="wrap">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className="grid gap-x-14 gap-y-6 border-b border-navy-rule py-12 md:grid-cols-[5fr_7fr] md:py-16"
            >
              <h2>{service.title}</h2>
              <div>
                <p className="text-xl font-medium leading-snug">{service.situation}</p>
                <p className="mt-4 max-w-[38em] text-navy-soft">{service.description}</p>
                <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
                  {service.includes.map((item) => (
                    <li key={item} className="border-t border-navy-rule py-2.5">{item}</li>
                  ))}
                </ul>
                <Link to={consultationLink(service.id)} className="btn mt-6 max-sm:w-full">{service.ask}</Link>
              </div>
            </article>
          ))}
          <div className="mt-16">
            <HealthCheckStart />
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
};

export default ServicesPage;
