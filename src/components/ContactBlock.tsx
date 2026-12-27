import { ContactButton } from "@/components/ContactButton";
import { EMAIL, WHATSAPP_DISPLAY, WHATSAPP_URL } from "@/lib/site";

export function ContactBlock() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-line px-gutter py-section"
    >
      <h2 id="contact-heading" className="sr-only">
        Contact
      </h2>
      <div className="flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
        <ContactButton href={WHATSAPP_URL} external />
        <ul className="flex flex-col gap-1 text-[0.9375rem] md:items-end">
          <li>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 hover:underline"
            >
              WhatsApp {WHATSAPP_DISPLAY}
            </a>
          </li>
          <li>
            <a
              href={`mailto:${EMAIL}`}
              className="underline-offset-4 hover:underline"
            >
              {EMAIL}
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
