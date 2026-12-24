import { useLocation } from 'react-router-dom';
import type { ServiceId } from '@/lib/site';

/** Pages that end with the consultation form, so the visitor does not have to leave them. */
const PAGES_WITH_FORM = ['/', '/services', '/about', '/contact'];

/** Where "Get a free consultation" goes: the form on this page, or the contact page. */
export const useConsultationLink = () => {
  const { pathname } = useLocation();
  return (about?: ServiceId) => ({
    pathname: PAGES_WITH_FORM.includes(pathname) ? pathname : '/contact',
    search: about ? `?about=${about}` : '',
    hash: '#contact',
  });
};
