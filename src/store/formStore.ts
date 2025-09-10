import { create } from "zustand";
import { persist } from "zustand/middleware";

type FormStore = {
  values: Record<string, any>;
  setValue: (name: string, value: any) => void;
  setMany: (vals: Record<string, any>) => void;
  reset: () => void;
};

export const useFormStore = create<FormStore>()(
  persist(
    (set) => ({
      values: {},
      setValue: (name, value) =>
        set((s) => ({ values: { ...s.values, [name]: value } })),
      setMany: (vals) =>
        set((s) => ({ values: { ...s.values, ...vals } })),
      reset: () => set({ values: {} }),
    }),
    { name: "global-form-values" } // persists in localStorage
  )
);
