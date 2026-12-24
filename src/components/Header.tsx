import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { clsx } from 'clsx';
import { useConsultationLink } from '@/hooks/useConsultationLink';
import { CONTACT, CTA } from '@/lib/site';

const NAVIGATION = [
  { name: 'Services', href: '/services' },
  { name: 'About us', href: '/about' },
  { name: 'Health Check', href: '/questionnaire' },
  { name: 'Contact', href: '/contact' },
];

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const consultationLink = useConsultationLink();

  useEffect(() => {
    const update = () => setIsScrolled(window.scrollY > 8);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.key]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [isMenuOpen]);

  return (
    <header
      className={clsx(
        'sticky top-0 z-40 border-b border-navy-rule transition-colors duration-200',
        (isScrolled || isMenuOpen) && 'bg-navy-pale'
      )}
    >
      <div className="wrap grid h-[88px] grid-cols-[1fr_auto] items-center gap-4 lg:grid-cols-[1fr_auto_1fr]">
        <nav aria-label="Main" className="hidden gap-5 text-[0.94rem] lg:flex xl:gap-9 xl:text-base">
          {NAVIGATION.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) =>
                clsx(
                  'whitespace-nowrap decoration-1 underline-offset-[10px] transition-colors duration-300 hover:text-navy',
                  isActive ? 'text-navy underline' : 'text-navy-soft'
                )
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        <Link to="/" className="flex items-center gap-3.5 max-lg:order-first">
          <img src="/logo-mark.webp" alt="" width={46} height={46} className="h-[46px] w-[46px] rounded-full" />
          <span className="font-serif text-[1.5rem] leading-none tracking-[-0.01em]">
            RT Dynamic
            <span className="mt-1.5 block font-sans text-[0.8rem] tracking-[0.01em] text-navy-soft">
              Business Consulting
            </span>
          </span>
        </Link>

        <div className="flex items-center justify-end gap-8 text-[0.94rem] xl:text-base">
          <a
            href={CONTACT.phone.href}
            className="hidden whitespace-nowrap text-navy-soft transition-colors duration-300 hover:text-navy xl:block"
          >
            {CONTACT.phone.label}
          </a>
          <Link
            to={consultationLink()}
            className="btn hidden !min-h-[46px] whitespace-nowrap !px-6 !py-2 md:inline-flex"
          >
            {CTA.consultation}
          </Link>
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            className="min-h-[46px] pl-3 font-medium underline decoration-1 underline-offset-[7px] lg:hidden"
          >
            {isMenuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav id="mobile-menu" aria-label="Main" className="wrap pb-8 lg:hidden">
          {NAVIGATION.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className="flex min-h-[64px] items-center border-b border-navy-rule font-serif text-[1.5rem] font-light aria-[current=page]:font-normal"
            >
              {item.name}
            </NavLink>
          ))}
          <Link to={consultationLink()} className="btn mt-8 w-full">
            {CTA.consultation}
          </Link>
        </nav>
      )}
    </header>
  );
};

export default Header;
