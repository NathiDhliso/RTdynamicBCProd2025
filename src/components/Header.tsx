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
      <div className="wrap flex h-[76px] items-center gap-8">
        <Link to="/" className="mr-auto flex items-center gap-3 font-semibold leading-tight">
          <img src="/logo-mark.webp" alt="" width={44} height={44} className="h-11 w-11 rounded-full" />
          <span>
            RT Dynamic
            <span className="block text-[0.82rem] font-normal text-navy-soft">Business Consulting</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden gap-7 lg:flex">
          {NAVIGATION.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) =>
                clsx(
                  'underline-offset-8 transition-colors duration-200 hover:text-navy',
                  isActive ? 'text-navy underline' : 'text-navy-soft'
                )
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>
        <a href={CONTACT.phone.href} className="hidden text-navy-soft hover:text-navy md:block">
          {CONTACT.phone.label}
        </a>
        <Link to={consultationLink()} className="btn hidden min-h-[44px] px-[18px] py-2 md:inline-flex">
          {CTA.consultation}
        </Link>
        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          className="min-h-[44px] rounded border border-navy-line px-4 text-base font-medium lg:hidden"
        >
          {isMenuOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      {isMenuOpen && (
        <nav id="mobile-menu" aria-label="Main" className="wrap pb-6 lg:hidden">
          {NAVIGATION.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className="flex min-h-[50px] items-center border-b border-navy-rule aria-[current=page]:font-semibold"
            >
              {item.name}
            </NavLink>
          ))}
          <Link to={consultationLink()} className="btn mt-5 w-full">
            {CTA.consultation}
          </Link>
        </nav>
      )}
    </header>
  );
};

export default Header;
