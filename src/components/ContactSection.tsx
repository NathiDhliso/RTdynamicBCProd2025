import React from 'react';
import { clsx } from 'clsx';
import ConsultationForm from '@/components/ConsultationForm';
import { CONTACT } from '@/lib/site';

interface ContactSectionProps {
  heading?: 'h1' | 'h2';
  pale?: boolean;
}

/** The consultation form with the other ways to get in touch. Ends every main page. */
const ContactSection: React.FC<ContactSectionProps> = ({ heading: Heading = 'h2', pale = false }) => (
  <section id="contact" className={clsx('section', pale ? 'section-pale' : 'bg-navy-ground')}>
    {/* On phones the form comes straight after the heading, before the phone number and address */}
    <div className="wrap grid-12 lg:grid-rows-[auto_1fr]">
      <div className="col-lead">
        <Heading className="!text-[clamp(2.2rem,1.55rem+2.2vw,3.6rem)]">Tell us what you need</Heading>
        <p className="lead mt-7 max-w-[24em] [text-wrap:balance]">
          The first consultation is free. We reply within 24 hours.
        </p>
      </div>
      <div className="col-main lg:row-span-2 lg:row-start-1">
        <ConsultationForm />
      </div>
      <dl className="grid content-start gap-6 max-lg:mt-6 lg:col-span-5 lg:pt-6">
        <div>
          <dt className="small">Telephone</dt>
          <dd className="mt-1">
            <a href={CONTACT.phone.href} className="font-serif text-[1.9rem] font-light leading-tight tracking-[-0.01em] [font-variant-numeric:lining-nums]">
              {CONTACT.phone.label}
            </a>
            <br />
            <a href={CONTACT.secondPhone.href} className="link">{CONTACT.secondPhone.label}</a>
          </dd>
        </div>
        <div>
          <dt className="small">Email</dt>
          <dd className="mt-1"><a href={CONTACT.email.href} className="link">{CONTACT.email.label}</a></dd>
        </div>
        <div>
          <dt className="small">Office</dt>
          <dd className="mt-1">
            <a href={CONTACT.address.href} target="_blank" rel="noopener noreferrer" className="link">
              {CONTACT.address.label}
            </a>
            <span className="mt-1.5 block text-navy-soft">{CONTACT.hours}</span>
          </dd>
        </div>
      </dl>
    </div>
  </section>
);

export default ContactSection;
