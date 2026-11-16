import { media, site, type Img } from "./site";

export const contactMeta = {
  title: "Contact",
  description:
    "Tell us about your website or product and what you want more of: conversions, traffic or retention. We will reply with next steps.",
};

export const contactHero = {
  title: "Let’s get more out of your website.",
  image: {
    src: media("64l3Qidyw4y3D5wng0mTJwvxA.jpg"),
    width: 7678,
    height: 5038,
    alt: "",
  } satisfies Img,
  /* PLACEHOLDER: real phone number and email address. */
  phone: { label: "+00 000 000 0000", href: "tel:+000000000000" },
  email: { label: "hello@veoctech.com", href: "mailto:hello@veoctech.com" },
};

export type ContactField = {
  name: string;
  label: string;
  placeholder: string;
  type: "text" | "email" | "textarea";
  autoComplete?: string;
  inputMode?: "text" | "email" | "numeric";
  /** Short unit shown at the end of the field */
  adornment?: string;
  /** Sits next to its neighbour on desktop */
  half?: boolean;
};

export const contactForm = {
  title: "Book a website audit.",
  body: "Share your site, what you sell and where you think it is underperforming. We will come back with how an audit, a one-off project or a retainer would work for you.",
  fields: [
    { name: "name", label: "Name", placeholder: "Jane Smith", type: "text", autoComplete: "name", half: true },
    {
      name: "email",
      label: "Email",
      placeholder: "jane@company.com",
      type: "email",
      autoComplete: "email",
      inputMode: "email",
      half: true,
    },
    {
      name: "budget",
      label: "Budget",
      placeholder: "Enter budget",
      type: "text",
      autoComplete: "off",
      inputMode: "numeric",
      adornment: "$",
    },
    { name: "message", label: "Message", placeholder: "Type here…", type: "textarea", autoComplete: "off" },
  ] satisfies ContactField[],
  submit: "Submit",
  success: {
    title: "Message received.",
    body: "Thank you. We will get back to you within two business days.",
    reset: "Send another message",
  },
};

export const legacy = {
  label: "The Veoc Approach",
  /** Lit on scroll, letter by letter. */
  statement: "Audit, position, build, measure. Then do it again with what we learned.",
  litUntil: 0,
  body: "We work with live software companies as a single team of project managers, design engineers and brand designers, on a retainer or a one-off project.",
  socials: site.footer.socials,
  cta: { label: "Email Us", href: "mailto:hello@veoctech.com" },
  office: {
    image: {
      src: media("BaYHimDgZ5LwxTNRFLREkNHCO0.jpg"),
      width: 9504,
      height: 6168,
      alt: "The Veoc Tech studio",
    } satisfies Img,
    /* PLACEHOLDER: studio address and map link. */
    address: ["Veoc Tech Studio,", "address to be confirmed"],
    mapLabel: "Open the office location in Google Maps",
    mapHref: "https://www.google.ca/maps/",
  },
};
