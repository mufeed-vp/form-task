"use client";

import React, { useState } from "react";
import FormTabs from "@/src/widgets/FormTabs";
import ReCAPTCHA from "react-google-recaptcha";
import {
  plateDetailsFields,
  tcNoFields,
  licenceFields,
  ticketFields,
  captchaFields,
} from "@/src/data/forms";

export default function FinesPage() {
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);

  const handleSubmit = (values: any, active: string) => {
    if (!captchaToken) {
      alert("Please complete the captcha");
      return;
    }
    console.log("Form submitted:", { active, values, captchaToken });
    alert(`Form submitted successfully ${active} (Pay Against Impound)`);
  };
  return (
    <div className="Min-h-[calc(100vh-140px)] flex items-center py-10">
      <div className="max-w-3xl mx-auto w-full p-5 md:p-10 shadow-lg rounded-xl bg-white">
      <h1 className="text-2xl font-semibold text-center">Pay Against Impound</h1>
      <p className="text-slate-600 mt-2 mb-4 text-center">
        You can make Inquiries using : Dubai TC#s. , License No, Vehicle No and Fine No
      </p>
      <p className="text-slate-600 mt-2 mb-4 text-center">
        You must specify the fines source when you search by ticket number
      </p>

    <FormTabs
      tabs={[
        { key: "plate",   label: "Plate Details",  fields: [...plateDetailsFields]},
        { key: "tc",      label: "T.C. No.",       fields: [...tcNoFields] },
        { key: "licence", label: "Licence Details",fields: [...licenceFields] },
        { key: "ticket",  label: "Ticket Details", fields: [...ticketFields] },
      ]}
      onSubmit={(v, active) => { handleSubmit(v, active)}}
    />
    <div className="mt-4 flex justify-center">
      <ReCAPTCHA
        sitekey="6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI"
        onChange={setCaptchaToken}
      />
    </div>
     </div>
    </div>
  );
}
