import type { Language } from "./language";

export default function ContactButton({ language, placement = "footer" }: { language: Language; placement?: "header" | "footer" }) {
  const label = language === "en" ? "Contact me" : "İletişim";
  const hoverLabel = language === "en" ? "Let’s talk" : "Konuşalım";
  return (
    <a className={`contact-cta contact-cta--${placement}`} href="mailto:dilaraartspace@gmail.com" aria-label={label}>
      <span className="contact-cta-marker" aria-hidden="true">
        <svg viewBox="0 0 32 32" focusable="false"><path d="M7 25 25 7M11 7h14v14" /></svg>
      </span>
      <span className="contact-cta-text" aria-hidden="true">
        <span className="contact-cta-label">{label}</span>
        <span className="contact-cta-hover-label">{hoverLabel}</span>
      </span>
    </a>
  );
}

export function FloatingContact({ language }: { language: Language }) {
  return (
    <a className="floating-contact" href="mailto:dilaraartspace@gmail.com" aria-label={language === "en" ? "Contact me by email" : "E-posta ile iletişim"}>
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <rect x="3" y="5" width="18" height="14" rx="1"/>
        <path d="m3.5 6 8.5 6.5L20.5 6"/>
      </svg>
    </a>
  );
}
