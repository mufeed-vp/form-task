"use client";

import { useState } from "react";
import DynamicForm from "../../components/DynamicForm/DynamicForm";
import clsx from "clsx";
import { TabSpec } from "@/src/lib/types";


export default function FormTabs({
  tabs,
  onSubmit,
}: {
  tabs: TabSpec[];
  onSubmit?: (values: Record<string, any>, activeTab: string) => void;
}) {
  const [active, setActive] = useState(tabs[0].key);

  const current = tabs.find((t) => t.key === active)!;

  return (
    <div className="w-full">
      <div className="flex gap-2 mb-4 overflow-auto">
        {tabs.map((t) => (
          <button
            key={t.key}
            className={clsx(
              "px-3 py-2 rounded-lg border",
              active === t.key ? "bg-emerald-600 text-white" : "bg-white"
            )}
            onClick={() => setActive(t.key)}
            type="button"
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="rounded-xl border p-4 bg-white">
        <DynamicForm
          fields={current.fields}
          onSubmit={(v) => onSubmit?.(v, active)}
        />
      </div>
    </div>
  );
}
