import React from 'react';
import type { FieldError, UseFormRegister } from 'react-hook-form';
import { FormError } from '@/components/FormErrors';
import type { Question } from '@/lib/healthCheck';
import { businessHealthCheckSchema, fieldRule, type BusinessHealthCheckData } from '@/lib/schemas';

interface QuestionFieldProps {
  question: Question;
  register: UseFormRegister<BusinessHealthCheckData>;
  error?: FieldError;
}

const QuestionField: React.FC<QuestionFieldProps> = ({ question, register, error }) => {
  const { name, label, kind, options = [], optional } = question;
  const errorId = `${name}-error`;
  const shared = {
    'aria-invalid': !!error,
    'aria-describedby': errorId,
    ...register(name, fieldRule(businessHealthCheckSchema.shape[name])),
  };

  if (kind === 'choice') {
    return (
      <fieldset>
        <legend className="mb-2 text-[1.15rem] font-medium">{label}</legend>
        <div className="choices">
          {options.map((option) => (
            <label key={option.value} className="choice">
              <input type="radio" value={option.value} {...shared} />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
        <FormError id={errorId} message={error?.message} />
      </fieldset>
    );
  }

  return (
    <div>
      <label htmlFor={name} className="mb-1 block text-[1.15rem] font-medium">
        {label} {optional && <span className="font-normal text-navy-soft">Optional</span>}
      </label>
      {kind === 'select' && (
        <select id={name} className="field" {...shared}>
          <option value="">Choose one</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      )}
      {kind === 'textarea' && (
        <textarea id={name} rows={3} placeholder={question.placeholder} className="field" {...shared} />
      )}
      {kind === 'text' && (
        <input
          id={name}
          type={question.type ?? 'text'}
          autoComplete={question.autoComplete}
          className="field"
          {...shared}
        />
      )}
      <FormError id={errorId} message={error?.message} />
    </div>
  );
};

export default QuestionField;
