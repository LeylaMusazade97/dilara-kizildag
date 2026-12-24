import type { Language } from "./language";

export default function ContactButton({ language }: { language: Language }) {
  return (
    <a className="contact-cta" href="mailto:dilaraartspace@gmail.com">
      <span>{language === "en" ? "Contact me" : "İletişim"}</span>
      <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <path d="M7 25 25 7M11 7h14v14" />
      </svg>
    </a>
  );
}
