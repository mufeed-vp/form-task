"use client";

import { Formik, Form, Field, ErrorMessage } from "formik";
// Update the import path if the file is located elsewhere, for example:
import { buildValidationSchema } from "../../utils/yupBuilder";
import { useFormStore } from "../../store/formStore";
import { useMemo } from "react";
import clsx from "clsx";

export type Option = { label: string; value: string };

export type FieldConfig = {
  name: string;
  label: string;
  type:
    | "text"
    | "number"
    | "select"
    | "radio"
    | "checkbox"
    | "textarea"
    | "date"
    | "password";
  props?: Record<string, any>;
  options?: Option[];
  required?: boolean; // convenience flag
  validation?: {
    type?: "string" | "number" | "date";
    required?: boolean;
    requiredMessage?: string;
    email?: boolean;
    emailMessage?: string;
    min?: number;
    max?: number;
    minMessage?: string;
    maxMessage?: string;
    matches?: string;
    matchesMessage?: string;
  };
  showIf?: (values: Record<string, any>) => boolean;
  readOnly?: boolean;
};

type DynamicFormProps = {
  id?: string;
  fields: FieldConfig[];
  columns?: 1 | 2 | 3;
  submitLabel?: string;
  hideSubmit?: boolean;
  onSubmit?: (values: Record<string, any>) => void;
  onChange?: (values: Record<string, any>) => void;
  className?: string;
};

export default function DynamicForm({
  id,
  fields,
  columns = 2,
  submitLabel = "Submit",
  hideSubmit,
  onSubmit,
  onChange,
  className,
}: DynamicFormProps) {
  const { values: globalValues, setValue, setMany } = useFormStore();

  const initialValues = useMemo(() => {
    return fields.reduce<Record<string, any>>((acc, f) => {
      acc[f.name] = globalValues[f.name] ?? f.props?.defaultValue ?? "";
      return acc;
    }, {});
  }, [fields, globalValues]);

  const validationSchema = useMemo(() => {
    const withValidation = fields.map((f) =>
      f.required && !f.validation
        ? { ...f, validation: { required: true } }
        : f
    );
    return buildValidationSchema(withValidation);
  }, [fields]);

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      enableReinitialize
      onSubmit={(vals) => {
        setMany(vals); 
        onSubmit?.(vals);
      }}
    >
      {({ values, setFieldValue, handleChange }) => {
        const onAnyChange = (name: string, value: any) => {
          setFieldValue(name, value);
          setValue(name, value);
          onChange?.({ ...values, [name]: value });
        };

        const visibleFields = fields.filter(
          (f) => !f.showIf || f.showIf(values)
        );

        return (
          <Form
            id={id}
            className={clsx(
              "grid gap-4",
              columns === 1 && "grid-cols-1",
              columns === 2 && "grid-cols-1 md:grid-cols-2",
              columns === 3 && "grid-cols-1 md:grid-cols-3",
              className
            )}
          >
            {visibleFields.map((f) => (
              <div key={f.name} className="flex flex-col">
                <label className="mb-1 text-sm font-medium">
                  {f.label}
                  {(f.required || f.validation?.required) && (
                    <span className="text-red-500"> *</span>
                  )}
                </label>

                {["text", "number", "password", "date"].includes(f.type) && (
                  <Field name={f.name}>
                    {({ field }: any) => (
                      <input
                        {...field}
                        type={f.type}
                        onChange={(e) => onAnyChange(f.name, e.target.value)}
                        className={clsx(
                          "border rounded-lg px-3 py-2 outline-none focus:ring w-full",
                          f.props?.className
                        )}
                        {...f.props}
                      />
                    )}
                  </Field>
                )}

                {f.type === "textarea" && (
                  <Field name={f.name}>
                    {({ field }: any) => (
                      <textarea
                        {...field}
                        onChange={(e) => onAnyChange(f.name, e.target.value)}
                        className={clsx(
                          "border rounded-lg px-3 py-2 outline-none focus:ring w-full min-h-[100px]",
                          f.props?.className
                        )}
                        {...f.props}
                      />
                    )}
                  </Field>
                )}

                {f.type === "select" && (
                  <Field as="select" name={f.name}>
                    {({ field }: any) => (
                      <select
                        {...field}
                        onChange={(e) => onAnyChange(f.name, e.target.value)}
                        className={clsx(
                          "border rounded-lg px-3 py-2 outline-none focus:ring w-full",
                          f.props?.className
                        )}
                        {...f.props}
                      >
                        <option value="">
                          {f.props?.placeholder ?? "Choose"}
                        </option>
                        {f.options?.map((o) => (
                          <option key={o.value} value={o.value}>
                            {o.label}
                          </option>
                        ))}
                      </select>
                    )}
                  </Field>
                )}

                {f.type === "radio" && (
                  <div className="flex flex-wrap gap-4">
                    {f.options?.map((o) => (
                      <label key={o.value} className="inline-flex items-center gap-2">
                        <input
                          type="radio"
                          name={f.name}
                          value={o.value}
                          checked={values[f.name] === o.value}
                          onChange={() => onAnyChange(f.name, o.value)}
                          {...f.props}
                        />
                        <span>{o.label}</span>
                      </label>
                    ))}
                  </div>
                )}

                {f.type === "checkbox" && (
                  <label className="inline-flex items-center gap-2">
                    <Field name={f.name}>
                      {({ field }: any) => (
                        <input
                          type="checkbox"
                          checked={Boolean(field.value)}
                          onChange={(e) => onAnyChange(f.name, e.target.checked)}
                          {...f.props}
                        />
                      )}
                    </Field>
                    <span className="text-sm">{f.props?.checkboxLabel}</span>
                  </label>
                )}

                <ErrorMessage
                  name={f.name}
                  component="div"
                  className="mt-1 text-xs text-red-600"
                />
              </div>
            ))}

            {!hideSubmit && (
              <div className="col-span-full">
                <button
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg"
                >
                  {submitLabel}
                </button>
              </div>
            )}
          </Form>
        );
      }}
    </Formik>
  );
}
