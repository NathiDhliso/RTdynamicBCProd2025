import { useEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

const SITE_NAME = 'RT Dynamic Business Consulting';
const PAGES: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Chartered accountants in Midrand',
    description:
      'Audits, SARS compliance and financial planning for South African businesses, led by two chartered accountants. The first consultation is free.',
  },
  '/services': {
    title: 'Audit, tax, consulting and financial systems',
    description:
      'What RT Dynamic can help with: audits, SARS and VAT, business decisions, and QuickBooks or other accounting systems.',
  },
  '/about': {
    title: 'About our chartered accountants',
    description:
      'Meet Rabelani Neluheni, CA(SA) and Tshephisho Ntsoane, CA(SA), the founders of RT Dynamic Business Consulting in Midrand.',
  },
  '/contact': {
    title: 'Get a free consultation',
    description: 'Tell us what you need help with. We reply within 24 hours and the first consultation is free.',
  },
  '/questionnaire': {
    title: 'Business Health Check',
    description:
      'Answer 12 to 16 short questions about your business and get recommendations from RT Dynamic within 24 hours.',
  },
};

/** Starts each page at the top, or at the linked section, and keeps the tab title right. */
const ScrollManager = () => {
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();
  const previousPath = useRef<string | null>(null);

  useEffect(() => {
    const page = PAGES[pathname];
    document.title = `${page?.title ?? 'Page not found'} | ${SITE_NAME}`;
    if (page) {
      document.querySelector('meta[name="description"]')?.setAttribute('content', page.description);
    }
  }, [pathname]);

  useEffect(() => {
    const isFirstLoad = previousPath.current === null;
    const isSamePage = previousPath.current === pathname;
    previousPath.current = pathname;

    // On back and forward the browser restores the old position itself
    if (navigationType === 'POP' && !isFirstLoad) return;

    const section = hash ? document.getElementById(hash.slice(1)) : null;
    if (section) {
      section.scrollIntoView({ behavior: isSamePage ? 'auto' : 'instant' });
      section.tabIndex = -1;
      section.focus({ preventScroll: true });
    } else if (!isFirstLoad) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash, key, navigationType]);

  return null;
};

export default ScrollManager;
