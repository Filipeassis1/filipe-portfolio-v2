import { useEffect, useRef, useState } from "react";
import Icon from "./Icon.jsx";

export const CONTACT_EMAIL = "filipeassisr@gmail.com";

// Both labels share one grid cell, so the button keeps its width when the text swaps.
export default function CopyEmailButton({ className = "" }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function handleClick() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      // Clipboard unavailable (insecure context or permission denied): open the mail client instead.
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  }

  return (
    <button type="button" className={`copy-email ${className}`.trim()} onClick={handleClick}>
      <span className="copy-email__labels" aria-live="polite">
        <span className={`copy-email__label${copied ? " is-hidden" : ""}`} aria-hidden={copied}>Copiar e-mail</span>
        <span className={`copy-email__label copy-email__label--done${copied ? " is-visible" : ""}`} aria-hidden={!copied}>E-mail copiado!</span>
      </span>
      <Icon name={copied ? "check" : "copy"} size={20} className="copy-email__icon" />
    </button>
  );
}
