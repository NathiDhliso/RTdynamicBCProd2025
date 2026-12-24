import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ENTITY_TYPES } from '@/lib/healthCheck';
import { useQuestionnaireStore } from '@/store/questionnaireStore';

/** Starts the Health Check with its first question, so the first step is already taken. */
const HealthCheckStart: React.FC = () => {
  const navigate = useNavigate();
  const { answers, saveAnswers } = useQuestionnaireStore();

  return (
    <section id="health-check" className="section bg-navy-ground">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          navigate('/questionnaire');
        }}
        className="wrap grid-12"
      >
        <div className="col-lead">
          <h2>The Business Health Check</h2>
          <p className="lead mt-7 max-w-[25em]">
            If you would rather start on your own, answer 12 to 16 short questions. We review them and send
            recommendations within 24 hours.
          </p>
        </div>
        <div className="col-main">
          <fieldset>
            <legend className="label mb-2">First question: what type of business is it?</legend>
            <div className="choices">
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
          <button type="submit" className="btn mt-10 max-sm:w-full">
            {answers.entityType ? 'Continue to question 2' : 'Start the Health Check'}
          </button>
        </div>
      </form>
    </section>
  );
};

export default HealthCheckStart;
