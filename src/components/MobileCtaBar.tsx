import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { clsx } from 'clsx';
import { useConsultationLink } from '@/hooks/useConsultationLink';
import { CONTACT, CTA } from '@/lib/site';

/** Phones: keeps the main action within reach between the first screen and the form. */
const MobileCtaBar: React.FC = () => {
  const { pathname } = useLocation();
  const [isVisible, setIsVisible] = useState(false);
  const consultationLink = useConsultationLink();

  useEffect(() => {
    const update = () => {
      const form = document.getElementById('contact');
      const formReached = form && form.getBoundingClientRect().top < window.innerHeight * 0.6;
      setIsVisible(window.scrollY > window.innerHeight * 0.7 && !formReached);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [pathname]);

  // The Health Check has its own buttons
  if (pathname === '/questionnaire') return null;

  return (
    <div
      className={clsx(
        'fixed inset-x-0 bottom-0 z-30 flex gap-2.5 border-t border-navy-rule bg-navy-pale px-5 pb-[calc(10px+env(safe-area-inset-bottom))] pt-2.5 transition-[transform,visibility] duration-200 md:hidden',
        isVisible ? 'visible translate-y-0' : 'invisible translate-y-full'
      )}
    >
      <a href={CONTACT.phone.href} className="btn btn-outline !min-h-[52px] !px-6">
        Call
      </a>
      <Link to={consultationLink()} className="btn !min-h-[52px] flex-1 !px-3">
        {CTA.consultation}
      </Link>
    </div>
  );
};

export default MobileCtaBar;
