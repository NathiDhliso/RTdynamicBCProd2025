import React from 'react';
import { clsx } from 'clsx';
import { CONTACT } from '@/lib/site';

/** The message under one field. */
export const FormError: React.FC<{ id: string; message?: string }> = ({ id, message }) => (
  <p id={id} className={message ? 'field-error' : 'hidden'}>
    {message}
  </p>
);

/** Shown above the send button when a form did not arrive, with another way to reach us. */
export const SendError: React.FC<{ message: string; className?: string }> = ({ message, className }) => (
  <div role="alert" className={clsx(className, !message && 'hidden')}>
    {message && (
      <p className="rounded border border-danger px-4 py-3 text-danger">
        {message} You can also call{' '}
        <a href={CONTACT.phone.href} className="font-semibold underline">{CONTACT.phone.label}</a> or email{' '}
        <a href={CONTACT.email.href} className="font-semibold underline">{CONTACT.email.label}</a>.
      </p>
    )}
  </div>
);
