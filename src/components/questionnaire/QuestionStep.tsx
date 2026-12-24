import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import QuestionField from '@/components/questionnaire/QuestionField';
import { SendError } from '@/components/FormErrors';
import type { Step } from '@/lib/healthCheck';
import type { BusinessHealthCheckData } from '@/lib/schemas';
import { useQuestionnaireStore } from '@/store/questionnaireStore';

interface QuestionStepProps {
  step: Step;
  isLast: boolean;
  sendError: string;
  onBack?: () => void;
  onDone: () => void | Promise<void>;
}

/** One screen of the Health Check. Answers are saved as they are given. */
const QuestionStep: React.FC<QuestionStepProps> = ({ step, isLast, sendError, onBack, onDone }) => {
  const { answers, saveAnswers } = useQuestionnaireStore();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<BusinessHealthCheckData>({ defaultValues: answers, shouldUnregister: true });

  useEffect(() => {
    const subscription = watch((values) => saveAnswers(values));
    return () => subscription.unsubscribe();
  }, [watch, saveAnswers]);

  const asked = step.questions.filter((question) => question.when?.(answers) ?? true);

  return (
    <form onSubmit={handleSubmit(onDone)} noValidate className="space-y-9">
      {asked.map((question) => (
        <QuestionField
          key={question.name}
          question={question}
          register={register}
          error={errors[question.name]}
        />
      ))}
      <SendError message={sendError} />
      <div className="flex flex-wrap gap-3">
        <button type="submit" disabled={isSubmitting} className="btn max-sm:order-1 max-sm:w-full sm:order-2">
          {isSubmitting ? 'Sending…' : isLast ? 'Get my recommendations' : 'Continue'}
        </button>
        {onBack && (
          <button type="button" onClick={onBack} className="btn btn-outline max-sm:order-2 max-sm:w-full sm:order-1">
            Back
          </button>
        )}
      </div>
      {isLast && (
        <p className="text-[0.95rem] text-navy-soft">
          We only use your details to reply and to provide our services.
        </p>
      )}
    </form>
  );
};

export default QuestionStep;
