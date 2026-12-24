import React, { useEffect, useRef, useState } from 'react';
import QuestionStep from '@/components/questionnaire/QuestionStep';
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
      await submitForm('/api/questionnaire', payload);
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
        <h1 ref={headingRef} tabIndex={-1} className="max-w-[12em]">Thank you, {sent.contactName}. We have your answers.</h1>
        <p className="lead mt-8">We will review them and send recommendations to {sent.email} within 24 hours.</p>
        <p className="lead mt-3">
          Need an answer sooner? Call{' '}
          <a href={CONTACT.phone.href} className="link">{CONTACT.phone.label}</a>, {CONTACT.hours}.
        </p>
        <button type="button" onClick={startAgain} className="btn btn-outline mt-10">
          Fill it in for another business
        </button>
      </section>
    );
  }

  return (
    <section className="section-pale">
      <div className="wrap grid-12 py-[clamp(56px,7vw,112px)]">
        <div className="col-lead lg:sticky lg:top-[136px] lg:self-start">
          <h1 className="!text-[clamp(2.2rem,1.55rem+2.2vw,3.6rem)] !leading-[1.08]">Business Health Check</h1>
          <p className={`lead mt-7 max-w-[25em] ${current > 0 ? 'max-lg:hidden' : ''}`}>
            It takes 12 to 16 short questions, most of them multiple choice. We review your answers and send
            recommendations within 24 hours.
          </p>
        </div>

        <div className="form-card col-main">
          <div className="flex gap-2" aria-hidden="true">
            {steps.map(({ title }, index) => (
              <span key={title} className={`h-px flex-1 ${index <= current ? 'bg-navy shadow-[0_1px_0_0_#0A2342]' : 'bg-navy-line'}`} />
            ))}
          </div>
          <p className="small mt-4">
            Step {current + 1} of {steps.length}
          </p>
          <h2 ref={headingRef} tabIndex={-1} className="mb-12 mt-8 !text-[clamp(1.8rem,1.5rem+1vw,2.5rem)]">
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
      </div>
    </section>
  );
};

export default QuestionnairePage;
