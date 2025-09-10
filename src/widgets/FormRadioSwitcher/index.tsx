"use client";

import { useState } from "react";
import DynamicForm, { FieldConfig } from "../../components/DynamicForm/DynamicForm";
import clsx from "clsx";



export type TabSpec = { key: string; label: string; fields: FieldConfig[] };

export default function FormTabs({
  groups,
  name = "formMode",
  legend = "Choose a form",
  onSubmit,
}: {
  groups: { key: string; label: string; fields: FieldConfig[] }[];
  name?: string;
  legend?: string;
  onSubmit?: (values: Record<string, any>, activeKey: string) => void;
}) {
  const [active, setActive] = useState(groups[0].key);
  const current = groups.find((g) => g.key === active)!;

  return (
    <div className="w-full">
      <fieldset className="rounded-xl border p-3 mb-4">
        <legend className="text-sm font-medium">{legend}</legend>
        <div className="flex flex-wrap gap-4 mt-2">
          {groups?.map((g) => (
            <label key={g.key} className="inline-flex items-center gap-2">
              <input
                type="radio"
                name={name}
                value={g.key}
                checked={active === g.key}
                onChange={() => setActive(g.key)}
              />
              {g.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="rounded-xl border p-4 bg-white">
        <DynamicForm
          fields={current.fields}
          onSubmit={(v) => onSubmit?.(v, active)}
        />
      </div>
    </div>
  );
}
