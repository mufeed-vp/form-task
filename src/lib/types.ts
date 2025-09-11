export type MenuItem = {
  menuId: string;
  title: string;
  menuUrl: string;
};


export type HomePromoItem = {
  footerId: string;
  column: number;
  title: string;
  value: string;
  icon: string;
  url: string;
};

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
  sync?: boolean;
};

export type DynamicFormProps = {
  id?: string;
  fields: FieldConfig[];
  columns?: 1 | 2 | 3;
  submitLabel?: string;
  hideSubmit?: boolean;
  onSubmit?: (values: Record<string, any>) => void;
  onChange?: (values: Record<string, any>) => void;
  className?: string;
};

export type TabSpec = { key: string; label: string; fields: FieldConfig[] };








