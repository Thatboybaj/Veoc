"use client";

import { useId, useState } from "react";
import { contactForm, type ContactField } from "@/data/contact";
import { Button } from "../../ui/Button";
import { Reveal } from "../../ui/Reveal";

const shell =
  "relative flex w-full rounded-xs bg-ink/3 transition-colors duration-200 hover:bg-ink/6 focus-within:bg-ink/6 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ink";
const control =
  "w-full bg-transparent px-3 text-[1rem] leading-5 font-light tracking-[0.02em] text-ink outline-none placeholder:text-ink/40 lg:text-small lg:leading-5";

function Field({ field, id }: { field: ContactField; id: string }) {
  return (
    <div className={`flex flex-col gap-2.5 ${field.half ? "" : "lg:col-span-2"}`}>
      <label htmlFor={id} className="self-start text-small font-light">
        {field.label}
      </label>
      <div className={shell}>
        {field.type === "textarea" ? (
          <textarea
            id={id}
            name={field.name}
            required
            rows={4}
            placeholder={field.placeholder}
            autoComplete={field.autoComplete}
            className={`${control} h-[100px] resize-none py-3`}
          />
        ) : (
          <input
            id={id}
            name={field.name}
            type={field.type}
            required
            placeholder={field.placeholder}
            autoComplete={field.autoComplete}
            inputMode={field.inputMode}
            className={`${control} h-11 ${field.adornment ? "pr-8" : ""}`}
          />
        )}
        {field.adornment && (
          <span
            aria-hidden
            className="pointer-events-none absolute top-1/2 right-[15px] -translate-y-1/2 text-small font-light text-ink/80"
          >
            {field.adornment}
          </span>
        )}
      </div>
    </div>
  );
}

export function ContactForm() {
  const id = useId();
  const [sent, setSent] = useState(false);

  // NO BACKEND: this is a client-side stand-in. Native validation runs first,
  // then the form is swapped for an inline confirmation. Nothing is sent
  // anywhere — replace this handler with a server action / API call.
  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  if (sent) {
    return (
      <Reveal onLoad className="flex w-full flex-col items-start gap-5 rounded-xl bg-ink/3 p-6">
        <div role="status" className="flex flex-col gap-2.5">
          <p className="text-h4 font-medium">{contactForm.success.title}</p>
          <p className="text-body font-light">{contactForm.success.body}</p>
        </div>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="flex min-h-11 items-center text-small underline underline-offset-4 transition-opacity duration-200 hover:opacity-60 active:opacity-40"
        >
          {contactForm.success.reset}
        </button>
      </Reveal>
    );
  }

  return (
    <form onSubmit={onSubmit} className="group/form flex w-full flex-col items-start gap-[26px]">
      <div className="grid w-full gap-x-[13px] gap-y-4 lg:grid-cols-2">
        {contactForm.fields.map((field) => (
          <Field key={field.name} field={field} id={`${id}-${field.name}`} />
        ))}
      </div>
      {/* Dimmed until every required field is valid, like the reference */}
      <Button
        type="submit"
        className="w-[230px] !justify-start group-invalid/form:opacity-70 [&>span:last-child]:flex-1 [&>span:last-child]:text-center"
      >
        {contactForm.submit}
      </Button>
    </form>
  );
}
