import { FieldConfig } from "../lib/types";


export const plateDetailsFields: FieldConfig[] = [
  {
    name: "plateNo",
    label: "Plate No",
    type: "text",
    required: true,
    props: { placeholder: "Enter plate no" },
    validation: { required: true, matches: "^[A-Za-z0-9-]+$", matchesMessage: "Only letters/numbers/-" },
  },
  {
    name: "plateSource",
    label: "Plate Source",
    type: "select",
    required: true,
    options: [
      { label: "Dubai", value: "dubai" },
      { label: "Abu Dhabi", value: "abudhabi" },
      { label: "Sharjah", value: "sharjah" },
    ],
  },
  {
    name: "plateCategory",
    label: "Plate Category",
    type: "select",
    options: [
      { label: "Private", value: "private" },
      { label: "Commercial", value: "commercial" },
    ],
    validation: { required: true },
  },
  {
    name: "plateCode",
    label: "Plate Code",
    type: "select",
    options: "A,B,C,D,E".split(",").map((c) => ({ label: c, value: c })),
    validation: { required: true },
  },
];

export const tcNoFields: FieldConfig[] = [
  { name: "tcNo", label: "T.C. No.", type: "text", required: true, props: { placeholder: "Enter T.C. number" } },
  { name: "plateNo", label: "Plate No", type: "text", props: { placeholder: "Optional" } },
];

export const licenceFields: FieldConfig[] = [
  { name: "licenceNo", label: "Licence No", type: "text", required: true },
  { name: "licenceSource", label: "Issuer", type: "select", options: [
      { label: "Dubai", value: "dubai" },
      { label: "Abu Dhabi", value: "abudhabi" },
    ], validation: { required: true }
  },

  { name: "plateNo", label: "Plate No (auto)", type: "text", props: { disabled: false } },
];

export const ticketFields: FieldConfig[] = [
  { name: "ticketNo", label: "Ticket No", type: "text", required: true, props: { placeholder: "Enter ticket no" }},
  { name: "plateNo", label: "Plate No", type: "text" }, 
];

export const captchaFields: FieldConfig[] = [
  {
    name: "captcha",
    label: "Select captcha image",
    type: "radio",
    options: [
      { label: "Happy Face", value: "happy" },
      { label: "Building", value: "building" },
      { label: "Car", value: "car" },
      { label: "Calendar", value: "calendar" },
    ],
    validation: { required: true, requiredMessage: "Please select a captcha image" },
  },
];

export const exampleDetailsFields: FieldConfig[] = [
  { name: "hasTicket", label: "Do yoy have a Ticket?", type: "checkbox" , props: { className: "h-4 w-4 mr-2"} },
  { name: "ticketNo", label: "Ticket No", type: "text", props: { placeholder: "Enter ticket no" }, showIf: (values) => values.hasTicket === true, },
  {
    name: "plateNo",
    label: "Plate No",
    type: "text",
    required: true,
    props: { placeholder: "Enter plate no" },
    validation: { required: true, matches: "^[A-Za-z0-9-]+$", matchesMessage: "Only letters/numbers/-" },
  },
  {
    name: "description",
    label: "Description",
    type: "text",
    required: true,
    props: { placeholder: "Enter description (not auto-filled)" },
    validation: { required: true, requiredMessage: "Description is required" },
    sync: false
  },
];

export const byDemoDetailsFields: FieldConfig[] = [
  { name: "hasTicket", label: "Do yoy have a Ticket?", type: "checkbox" , props: { className: "h-4 w-4 mr-2"} },
  { name: "ticketNo", label: "Ticket No", type: "text", props: { placeholder: "Enter ticket no" }, showIf: (values) => values.hasTicket === true, },
  {
    name: "description",
    label: "Description",
    type: "text",
    required: true,
    props: { placeholder: "Enter description (not auto-filled)" },
    validation: { required: true, requiredMessage: "Description is required" },
    sync: false
  },
];
