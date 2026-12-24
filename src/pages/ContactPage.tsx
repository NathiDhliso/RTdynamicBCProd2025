import React from 'react';
import ContactSection from '@/components/ContactSection';
import NextSteps from '@/components/NextSteps';

const ContactPage: React.FC = () => (
  <>
    <ContactSection heading="h1" />
    <section className="section section-pale">
      <div className="wrap">
        <NextSteps />
      </div>
    </section>
  </>
);

export default ContactPage;
