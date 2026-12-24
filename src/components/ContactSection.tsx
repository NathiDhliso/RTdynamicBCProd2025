import React from 'react';
import ConsultationForm from '@/components/ConsultationForm';
import { CONTACT } from '@/lib/site';

/** The consultation form with the other ways to get in touch. Ends every main page. */
const ContactSection: React.FC<{ heading?: 'h1' | 'h2' }> = ({ heading: Heading = 'h2' }) => (
  <section id="contact" className="py-[clamp(72px,8.5vw,124px)]">
    {/* On phones the form comes straight after the heading, before the phone number and address */}
    <div className="wrap grid gap-x-20 gap-y-8 md:grid-cols-[5fr_6fr] md:grid-rows-[auto_1fr]">
      <div>
        <Heading>Tell us what you need. The first consultation is free.</Heading>
        <p className="mt-5 text-lg text-navy-soft">
          It takes a name, an email address and a topic. We reply within 24 hours.
        </p>
      </div>
      <div className="grid md:col-start-2 md:row-span-2 md:row-start-1">
        <ConsultationForm />
      </div>
      <div className="text-navy-soft">
        <p>Rather speak to someone now?</p>
        <a href={CONTACT.phone.href} className="block text-[1.7rem] font-medium tracking-tight text-navy">
          {CONTACT.phone.label}
        </a>
        <p>
          or <a href={CONTACT.secondPhone.href} className="link">{CONTACT.secondPhone.label}</a>
        </p>
        <p className="mt-4">
          <a href={CONTACT.email.href} className="link">{CONTACT.email.label}</a>
          <br />
          <a href={CONTACT.address.href} target="_blank" rel="noopener noreferrer" className="link">
            {CONTACT.address.label}
          </a>
          <br />
          {CONTACT.hours}
        </p>
      </div>
    </div>
  </section>
);

export default ContactSection;
