import Icon from "./Icon.jsx";

// Leads to the contact section on the home page, from any page.
export default function ContactButton() {
  return (
    <a className="home-button home-button--primary contact-button" href="/#contato">
      <span>Entrar em contato</span>
      <Icon name="envelope-simple" size={20} className="home-button__icon" />
    </a>
  );
}
