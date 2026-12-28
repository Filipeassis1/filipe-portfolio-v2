import { useState } from "react";
import CopyEmailButton, { CONTACT_EMAIL } from "./CopyEmailButton.jsx";
import Icon from "./Icon.jsx";

const socials = [
  { label: "LinkedIn", icon: "linkedin-logo", href: "https://www.linkedin.com/in/filipe-assis-2040741a1/" },
  { label: "Instagram", icon: "instagram-logo", href: "https://www.instagram.com/filipeassis1_/" },
  { label: "X", icon: "x-logo", href: "https://x.com/0x1flp" }
];

export default function ContactSection() {
  const [opened, setOpened] = useState(false);

  // The site has no backend: the form hands a ready message to the visitor's own mail app.
  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = data.get("name").trim();
    const subject = encodeURIComponent(`Contato pelo portfólio: ${name}`);
    const body = encodeURIComponent(`${data.get("message").trim()}\r\n\r\n${name}`);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setOpened(true);
  }

  return (
    <section id="contato" className="contact" aria-labelledby="contact-title">
      <span className="contact__beam" aria-hidden="true" />
      <span className="contact__beam contact__beam--gold" aria-hidden="true" />
      <div className="contact__main">
        <p className="contact__chip">Vamos conversar?</p>
        <h2 id="contact-title">Tem um produto com regras difíceis de explicar?</h2>

        <form className="contact__form" onSubmit={handleSubmit}>
          <label className="contact__field">
            <Icon name="user" size={20} />
            <span className="contact__label">Seu nome</span>
            <input name="name" type="text" autoComplete="name" placeholder="Seu nome" pattern=".*\S.*" title="Escreva seu nome" required />
          </label>
          <div className="contact__field contact__field--message">
            <Icon name="chat-circle" size={20} />
            <label className="contact__label" htmlFor="contact-message">Sua mensagem</label>
            <input id="contact-message" name="message" type="text" autoComplete="off" placeholder="Sua mensagem" pattern=".*\S.*" title="Escreva sua mensagem" required />
            <button type="submit" className="contact__submit">
              Enviar
              <Icon name="arrow-right" size={18} />
            </button>
          </div>
        </form>

        <div className="contact__alternative">
          <p role="status">{opened ? "Seu app de e-mail deve abrir com a mensagem pronta. Se não abrir:" : "Enviar abre seu app de e-mail. Se preferir:"}</p>
          <CopyEmailButton />
        </div>
      </div>

      <footer className="contact__footer">
        <p>Filipe Assis · Belo Horizonte, MG</p>
        <nav aria-label="Redes sociais">
          {socials.map((item) => (
            <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" aria-label={item.label}>
              <Icon name={item.icon} size={20} />
            </a>
          ))}
        </nav>
      </footer>
    </section>
  );
}
