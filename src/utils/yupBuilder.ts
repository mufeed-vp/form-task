import * as Yup from "yup";
import { FieldConfig } from "../components/DynamicForm/DynamicForm";

export function buildValidationSchema(fields: FieldConfig[]) {
  const shape: Record<string, any> = {};
  for (const f of fields) {
    // skip computed/hidden fields
    if (f.readOnly && !f.required) continue;

    let schema: any;
    const t = f.validation?.type || "string";

    if (t === "number") schema = Yup.number();
    else if (t === "date") schema = Yup.date();
    else schema = Yup.string();

    const v = f.validation || {};
    if (v.required) schema = schema.required(v.requiredMessage || `${f.label} is required`);
    if (v.email) schema = schema.email(v.emailMessage || "Invalid email");
    if (typeof v.min === "number") schema = schema.min(v.min, v.minMessage);
    if (typeof v.max === "number") schema = schema.max(v.max, v.maxMessage);
    if (v.matches) schema = schema.matches(new RegExp(v.matches), v.matchesMessage);

    shape[f.name] = schema;
  }
  return Yup.object().shape(shape);
}
