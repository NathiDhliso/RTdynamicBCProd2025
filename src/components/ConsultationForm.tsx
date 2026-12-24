import React, { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useLocation, useSearchParams } from 'react-router-dom';
import { FormError, SendError } from '@/components/FormErrors';
import { SubmitError, submitForm } from '@/lib/api';
import { consultationSchema, fieldRule, type ConsultationData } from '@/lib/schemas';
import { CONTACT, SERVICES } from '@/lib/site';

const rules = consultationSchema.shape;

/** Only a name and an email address have to be typed. The rest of the message is written for the visitor. */
const ConsultationForm: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { key } = useLocation();
  const [sent, setSent] = useState<ConsultationData | null>(null);
  const [sendError, setSendError] = useState('');
  const sentRef = useRef<HTMLDivElement>(null);
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ConsultationData>({ defaultValues: { topic: '', name: '', email: '', note: '' } });

  // Links such as "Talk to us about tax" arrive with the topic already chosen
  const about = searchParams.get('about');
  useEffect(() => {
    const service = SERVICES.find(({ id }) => id === about);
    if (service) setValue('topic', service.title);
  }, [about, key, setValue]);

  useEffect(() => {
    if (sent) sentRef.current?.focus();
  }, [sent]);

  const topic = watch('topic');
  const hint =
    SERVICES.find(({ title }) => title === topic)?.hint ??
    'For example: what is worrying you, or what you want to achieve';

  const onSubmit = async (data: ConsultationData) => {
    setSendError('');
    const subject = data.topic || 'Not sure yet';
    try {
      await submitForm('/api/contact', {
        name: data.name.trim(),
        email: data.email.trim(),
        subject: `Free consultation: ${subject}`,
        message: `Help needed with: ${subject}\n\n${data.note.trim() || 'No note was added.'}`,
      });
      setSent(data);
    } catch (error) {
      setSendError(error instanceof SubmitError ? error.message : 'Something went wrong and this was not sent.');
      if (!(error instanceof SubmitError)) console.error(error);
    }
  };

  if (sent) {
    return (
      <div ref={sentRef} tabIndex={-1} className="form-card space-y-4 self-start">
        <h3 className="text-2xl">Thank you, {sent.name.trim()}. We have your request.</h3>
        <p>
          We will reply to {sent.email.trim()} within 24 hours
          {sent.topic && ` about ${sent.topic.toLowerCase()}`}.
        </p>
        <p className="text-navy-soft">
          Need an answer sooner? Call{' '}
          <a href={CONTACT.phone.href} className="link">{CONTACT.phone.label}</a>, {CONTACT.hours}.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="form-card grid gap-5 self-start sm:grid-cols-2">
      <div className="sm:col-span-2">
        <label htmlFor="topic" className="label">What do you need help with?</label>
        <select id="topic" className="field" {...register('topic')}>
          <option value="">I am not sure yet</option>
          {SERVICES.map(({ id, title }) => (
            <option key={id}>{title}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="name" className="label">Your name</label>
        <input
          id="name"
          autoComplete="name"
          className="field"
          aria-invalid={!!errors.name}
          aria-describedby="name-error"
          {...register('name', fieldRule(rules.name))}
        />
        <FormError id="name-error" message={errors.name?.message} />
      </div>
      <div>
        <label htmlFor="email" className="label">Email address</label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          className="field"
          aria-invalid={!!errors.email}
          aria-describedby="email-error"
          {...register('email', fieldRule(rules.email))}
        />
        <FormError id="email-error" message={errors.email?.message} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="note" className="label">
          Anything we should know? <span className="font-normal text-navy-soft">Optional</span>
        </label>
        <textarea
          id="note"
          rows={3}
          placeholder={hint}
          className="field"
          aria-invalid={!!errors.note}
          aria-describedby="note-error"
          {...register('note', fieldRule(rules.note))}
        />
        <FormError id="note-error" message={errors.note?.message} />
      </div>
      <SendError message={sendError} className="sm:col-span-2" />
      <button type="submit" disabled={isSubmitting} className="btn sm:col-span-2">
        {isSubmitting ? 'Sending…' : 'Request my free consultation'}
      </button>
      <p className="text-[0.95rem] text-navy-soft sm:col-span-2">
        We only use your details to reply and to provide our services.
      </p>
    </form>
  );
};

export default ConsultationForm;
