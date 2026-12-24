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
        <h1 className="max-w-[11em]">Audit, tax, consulting and financial systems</h1>
        <p className="lead mt-8 max-w-[33em] lg:mt-10">
          Use us for one audit or tax matter, or for ongoing support. The first consultation is free, and you
          know the price before any paid work starts.
        </p>
        <Link to={consultationLink()} className="btn mt-10 lg:mt-12">{CTA.consultation}</Link>
      </section>

      <section className="section-pale">
        <div className="wrap">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className="grid-12 !gap-y-7 lg:items-baseline border-navy-rule py-[clamp(64px,8vw,120px)] [&:not(:first-child)]:border-t"
            >
              <h2 className="col-lead">{service.title}</h2>
              <div className="col-main">
                <p className="font-serif text-[clamp(1.35rem,1.2rem+0.7vw,1.75rem)] font-light leading-[1.32] tracking-[-0.01em] [text-wrap:balance]">
                  {service.situation}
                </p>
                <p className="mt-6 max-w-[38em] text-navy-soft">{service.description}</p>
                <ul className="mt-10 grid gap-x-[clamp(20px,2.2vw,32px)] border-navy-rule sm:grid-cols-2">
                  {service.includes.map((item) => (
                    <li key={item} className="border-t border-navy-rule py-4">{item}</li>
                  ))}
                </ul>
                <Link to={consultationLink(service.id)} className="btn btn-outline mt-8 max-sm:w-full">{service.ask}</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <HealthCheckStart />

      <ContactSection pale />
    </>
  );
};

export default ServicesPage;
