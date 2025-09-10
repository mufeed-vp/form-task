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
import Link from "next/link";
import FormRadioSwitcher from "@/src/widgets/FormRadioSwitcher";

export default function FinesPage() {
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);

  const handleSubmit = (values: any, active: string) => {
    if (!captchaToken) {
      alert("Please complete the captcha");
      return;
    }
    console.log("Form submitted:", { active, values, captchaToken });
    alert(`Form submitted successfully ${active} (Example`);
  };
  return (
    <div className="Min-h-[calc(100vh-140px)] flex items-center py-10">
      <div className="max-w-3xl mx-auto w-full p-5 md:p-10 shadow-lg rounded-xl bg-white">
      <h1 className="text-2xl font-semibold text-center">Example: Same Payment Form in Radio Mode </h1>
      <p className="text-slate-600 mt-2 mb-4 text-center">
        This page demonstrates the dynamic form functionality. The form fields are shared with the Fines Inquiry & Payment page, and field values are auto-filled when the same names are used. This setup was created to test and validate the dynamic form behavior.
      </p>

    <FormRadioSwitcher
          groups={[
            { key: "byPlate", label: "By Plate", fields: plateDetailsFields },
            { key: "byLicence", label: "By Licence", fields: licenceFields },
          ]}
          legend="Choose inquiry type"
          onSubmit={(vals, key) => handleSubmit(vals, key)}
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
