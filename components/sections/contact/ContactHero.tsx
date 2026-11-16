import Image from "next/image";
import { PhoneIcon } from "@phosphor-icons/react/dist/ssr";
import { contactForm, contactHero } from "@/data/contact";
import { Reveal } from "../../ui/Reveal";
import { ContactForm } from "./ContactForm";

const link = "transition-opacity duration-200 hover:opacity-70 active:opacity-50";

export function ContactHero() {
  return (
    <section className="flex flex-col gap-2.5 bg-paper p-(--frame) lg:min-h-svh lg:flex-row">
      {/* Photo panel: second on small screens, left on desktop */}
      <div className="relative order-2 flex flex-col justify-end gap-[30px] overflow-hidden rounded-2xl bg-ink px-5 pt-[300px] pb-10 text-paper lg:order-1 lg:flex-1 lg:gap-[46px] lg:px-10 lg:pt-[160px] lg:pb-[70px]">
        <Reveal onLoad className="absolute inset-0">
          <Image
            src={contactHero.image.src}
            alt={contactHero.image.alt}
            fill
            priority
            sizes="(min-width: 1200px) calc(100vw - 534px), calc(100vw - 24px)"
            className="object-cover grayscale"
          />
          <div aria-hidden className="absolute inset-0 bg-ink/40" />
        </Reveal>
        <Reveal onLoad delay={0.2} className="relative">
          <h1 className="max-w-[440px] text-h1 font-medium text-wrap">{contactHero.title}</h1>
        </Reveal>
        <Reveal onLoad delay={0.3} className="relative flex flex-col items-start">
          <a
            href={contactHero.phone.href}
            className={`-my-3 flex min-h-11 items-center gap-1.5 text-small leading-[1.4] ${link}`}
          >
            <PhoneIcon aria-hidden size={20} />
            {contactHero.phone.label}
          </a>
          <a
            href={contactHero.email.href}
            className={`mt-1.5 -mb-1 flex min-h-11 items-center text-[1.625rem] leading-[1.4] font-medium tracking-[-0.01em] lg:mt-3.5 lg:-mb-0.5 lg:text-h3 ${link}`}
          >
            {contactHero.email.label}
          </a>
        </Reveal>
      </div>

      {/* Form panel */}
      <div className="order-1 ml-auto flex w-full flex-col gap-10 px-2.5 pt-[120px] pb-[100px] max-w-[500px] lg:order-2 lg:w-[500px] lg:shrink-0 lg:pt-[121px] lg:pr-10 lg:pl-[34px]">
        <Reveal onLoad delay={0.4} className="flex flex-col gap-5">
          <h2 className="text-h2 font-medium text-wrap">{contactForm.title}</h2>
          <p className="text-body font-light">{contactForm.body}</p>
        </Reveal>
        <Reveal onLoad delay={0.5}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
