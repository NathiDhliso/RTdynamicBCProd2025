import React, { useEffect, useRef, useState } from 'react';
import QuestionStep from '@/components/questionnaire/QuestionStep';
import { calculateQuote } from '@/hooks/useQuote';
import { SubmitError, submitForm } from '@/lib/api';
import { answersToSend, stepsFor } from '@/lib/healthCheck';
import { CONTACT } from '@/lib/site';
import { useQuestionnaireStore } from '@/store/questionnaireStore';

const SENT_KEY = 'questionnaire_submitted';
const REMEMBER_FOR_MS = 24 * 60 * 60 * 1000;

interface Sent {
  contactName: string;
  email: string;
  timestamp: string;
}

/** A Health Check sent in the last 24 hours, so nobody fills it in twice by accident. */
const readRecentlySent = (): Sent | null => {
  try {
    const sent: Sent | null = JSON.parse(localStorage.getItem(SENT_KEY) ?? 'null');
    return sent && Date.now() - Date.parse(sent.timestamp) < REMEMBER_FOR_MS ? sent : null;
  } catch {
    return null;
  }
};

const rememberSent = (sent: Sent) => {
  try {
    localStorage.setItem(SENT_KEY, JSON.stringify(sent));
  } catch {
    // Private browsing: the confirmation still shows, it is just not remembered
  }
};

const QuestionnairePage: React.FC = () => {
  const { step, answers, goToStep, reset } = useQuestionnaireStore();
  const [sent, setSent] = useState(readRecentlySent);
  const [sendError, setSendError] = useState('');
  const headingRef = useRef<HTMLHeadingElement>(null);
  const shownStep = useRef(step);

  const steps = stepsFor(answers);
  const current = Math.min(step, steps.length - 1);
  const isLast = current === steps.length - 1;

  // Start each new screen at its heading, for the eye and for screen readers
  useEffect(() => {
    if (shownStep.current === step && !sent) return;
    shownStep.current = step;
    window.scrollTo({ top: 0, behavior: 'instant' });
    headingRef.current?.focus({ preventScroll: true });
  }, [step, sent]);

  const send = async () => {
    setSendError('');
    const payload = answersToSend(useQuestionnaireStore.getState().answers);
    try {
      await submitForm('/api/questionnaire', { ...payload, quoteDetails: calculateQuote(payload) });
    } catch (error) {
      setSendError(error instanceof SubmitError ? error.message : 'Something went wrong and this was not sent.');
      if (!(error instanceof SubmitError)) console.error(error);
      return;
    }
    const confirmation = {
      contactName: payload.contactName,
      email: payload.email,
      timestamp: new Date().toISOString(),
    };
    rememberSent(confirmation);
    setSent(confirmation);
    reset();
  };

  const startAgain = () => {
    localStorage.removeItem(SENT_KEY);
    setSent(null);
    reset();
  };

  if (sent) {
    return (
      <section className="wrap page-intro">
        <h1 ref={headingRef} tabIndex={-1}>Thank you, {sent.contactName}. We have your answers.</h1>
        <p>We will review them and send recommendations to {sent.email} within 24 hours.</p>
        <p>
          Need an answer sooner? Call{' '}
          <a href={CONTACT.phone.href} className="link">{CONTACT.phone.label}</a>, {CONTACT.hours}.
        </p>
        <button type="button" onClick={startAgain} className="btn btn-outline mt-9">
          Fill it in for another business
        </button>
      </section>
    );
  }

  return (
    <section className="wrap max-w-4xl py-10 sm:py-16">
      <h1 className="text-[clamp(2rem,1.4rem+2.2vw,3rem)]">Business Health Check</h1>
      {current === 0 && (
        <p className="mt-4 max-w-[36em] text-lg text-navy-soft">
          It takes 12 to 16 short questions, most of them multiple choice. We review your answers and send
          recommendations within 24 hours.
        </p>
      )}

      <div className="form-card mt-8">
        <p className="text-[0.95rem] text-navy-soft">
          Step {current + 1} of {steps.length}
        </p>
        <div className="mt-2.5 flex gap-1.5" aria-hidden="true">
          {steps.map(({ title }, index) => (
            <span key={title} className={`h-1 flex-1 ${index <= current ? 'bg-navy' : 'bg-navy-tint'}`} />
          ))}
        </div>
        <h2 ref={headingRef} tabIndex={-1} className="mb-8 mt-6 text-[clamp(1.5rem,1.3rem+0.8vw,2rem)]">
          {steps[current].title}
        </h2>
        <QuestionStep
          key={steps[current].title}
          step={steps[current]}
          isLast={isLast}
          sendError={isLast ? sendError : ''}
          onBack={current > 0 ? () => goToStep(current - 1) : undefined}
          onDone={isLast ? send : () => goToStep(current + 1)}
        />
      </div>
    </section>
  );
};

export default QuestionnairePage;
