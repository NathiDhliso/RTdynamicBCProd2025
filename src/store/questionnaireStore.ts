import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { BusinessHealthCheckData } from '@/lib/schemas';

interface QuestionnaireState {
  step: number;
  answers: Partial<BusinessHealthCheckData>;
  goToStep: (step: number) => void;
  saveAnswers: (answers: Partial<BusinessHealthCheckData>) => void;
  reset: () => void;
}

/** Kept until the browser tab is closed, so a refresh or a wrong tap does not lose the answers. */
export const useQuestionnaireStore = create<QuestionnaireState>()(
  persist(
    (set) => ({
      step: 0,
      answers: {},
      goToStep: (step) => set({ step }),
      saveAnswers: (answers) => set((state) => ({ answers: { ...state.answers, ...answers } })),
      reset: () => set({ step: 0, answers: {} }),
    }),
    { name: 'health_check_answers', storage: createJSONStorage(() => sessionStorage) }
  )
);
