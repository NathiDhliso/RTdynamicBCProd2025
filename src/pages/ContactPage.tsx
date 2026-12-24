import React from 'react';
import ContactSection from '@/components/ContactSection';
import NextSteps from '@/components/NextSteps';

const ContactPage: React.FC = () => (
  <>
    <ContactSection heading="h1" />
    <section className="section border-t border-navy-rule">
      <div className="wrap">
        <NextSteps />
      </div>
    </section>
  </>
);

export default ContactPage;
