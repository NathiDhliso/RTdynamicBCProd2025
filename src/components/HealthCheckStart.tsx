import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ENTITY_TYPES } from '@/lib/healthCheck';
import { useQuestionnaireStore } from '@/store/questionnaireStore';

/** Starts the Health Check with its first question, so the first step is already taken. */
const HealthCheckStart: React.FC = () => {
  const navigate = useNavigate();
  const { answers, saveAnswers } = useQuestionnaireStore();

  return (
    <form
      id="health-check"
      onSubmit={(event) => {
        event.preventDefault();
        navigate('/questionnaire');
      }}
      className="grid gap-7 rounded bg-navy-tint p-[clamp(28px,4vw,52px)]"
    >
      <div>
        <h3 className="text-[clamp(1.5rem,2.4vw,2rem)]">Not ready to talk? Start with the Business Health Check</h3>
        <p className="mt-3 max-w-[40em] text-navy-soft">
          It takes 12 to 16 short questions, most of them multiple choice. We review your answers and send
          recommendations within 24 hours.
        </p>
      </div>
      <fieldset>
        <legend className="label mb-3">First question: what type of business is it?</legend>
        <div className="flex flex-wrap gap-2.5">
          {ENTITY_TYPES.map(({ value, label }) => (
            <label key={value} className="choice">
              <input
                type="radio"
                name="business-type"
                value={value}
                checked={answers.entityType === value}
                onChange={() => saveAnswers({ entityType: value })}
              />
              <span>{label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <button type="submit" className="btn w-full sm:w-auto sm:justify-self-start">
        {answers.entityType ? 'Continue to question 2' : 'Start the Health Check'}
      </button>
    </form>
  );
};

export default HealthCheckStart;
