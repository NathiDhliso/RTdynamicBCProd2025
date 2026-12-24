import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Modal from '@/components/Modal';
import { CONTACT, SERVICES } from '@/lib/site';

const linkClass = 'inline-block py-1.5 transition-colors duration-200 hover:text-navy';

const Footer: React.FC = () => {
  const [openModal, setOpenModal] = useState<'privacy' | 'terms' | null>(null);
  const closeModal = () => setOpenModal(null);

  return (
    <footer className="bg-navy-tint text-base text-navy-soft">
      <div className="wrap grid-12 pb-20 pt-[clamp(72px,8vw,120px)]">
        <div className="col-lead">
          <p className="font-serif text-[1.9rem] font-light leading-[1.2] tracking-[-0.015em] text-navy">
            RT Dynamic
            <br />
            Business Consulting
          </p>
          <p className="mt-5">Chartered accountants in Midrand, South Africa.</p>
        </div>
        <div className="col-main -mt-1.5 grid gap-x-[clamp(20px,2.2vw,32px)] gap-y-10 grid-cols-2 sm:grid-cols-[1fr_1fr_1.25fr]">
          <ul>
            {SERVICES.map((service) => (
              <li key={service.id}>
                <Link to={`/services#${service.id}`} className={linkClass}>{service.title}</Link>
              </li>
            ))}
          </ul>
          <ul>
            <li><Link to="/about" className={linkClass}>About us</Link></li>
            <li><Link to="/questionnaire" className={linkClass}>Business Health Check</Link></li>
            <li><Link to="/#faq" className={linkClass}>Common questions</Link></li>
            <li><Link to="/contact" className={linkClass}>Contact</Link></li>
          </ul>
          <ul className="max-sm:col-span-2">
            <li>
              <a href={CONTACT.phone.href} className={linkClass}>{CONTACT.phone.label}</a>
              <br />
              <a href={CONTACT.secondPhone.href} className={linkClass}>{CONTACT.secondPhone.label}</a>
            </li>
            <li><a href={CONTACT.email.href} className={linkClass}>{CONTACT.email.label}</a></li>
            <li className="py-1.5">{CONTACT.address.label}</li>
            <li className="py-1.5">{CONTACT.hours}</li>
          </ul>
        </div>
      </div>

      {/* The extra space on phones keeps this clear of the fixed action bar */}
      <div className="wrap flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-navy/15 pb-28 pt-6 text-[0.94rem] md:pb-8">
        <p className="mr-auto">&copy; {new Date().getFullYear()} RT Dynamic Business Consulting</p>
        <button type="button" onClick={() => setOpenModal('privacy')} className={linkClass}>Privacy policy</button>
        <button type="button" onClick={() => setOpenModal('terms')} className={linkClass}>Terms of service</button>
      </div>

      <Modal isOpen={openModal === 'privacy'} onClose={closeModal} title="Privacy Policy">
        <>
          <p>Your privacy is important to us. This privacy policy explains how we collect, use, and protect your information.</p>
          <h3>Information We Collect</h3>
          <p>We collect information you provide directly to us, such as when you contact us or use our services.</p>
          <h3>How We Use Your Information</h3>
          <p>We use the information we collect to provide, maintain, and improve our services.</p>
          <h3>Information Sharing</h3>
          <p>We do not sell, trade, or otherwise transfer your personal information to third parties without your consent.</p>
        </>
      </Modal>

      <Modal isOpen={openModal === 'terms'} onClose={closeModal} title="Terms of Service">
        <>
          <p>By using our services, you agree to these terms. Please read them carefully.</p>
          <h3>Use of Services</h3>
          <p>You may use our services only as permitted by law and these terms.</p>
          <h3>Limitations</h3>
          <p>We provide our services "as is" and make no warranties about their reliability or availability.</p>
          <h3>Changes to Terms</h3>
          <p>We may modify these terms at any time. Continued use of our services constitutes acceptance of the modified terms.</p>
        </>
      </Modal>
    </footer>
  );
};

export default Footer;
