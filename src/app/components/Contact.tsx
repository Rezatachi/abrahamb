import CopyEmail from "./CopyEmail";
import { profile } from "../portfolio";

const socials = [
  ["X (@abrahamdevs)", profile.links.x],
  ["GitHub", profile.links.github],
  ["LinkedIn", profile.links.linkedin],
  ["Hugging Face", profile.links.huggingFace],
  ["ALTERA Studios", profile.links.altera],
] as const;

export default function Contact() {
  return (
    <section
      className="content-section contact-section"
      id="contact"
      aria-labelledby="contact-title"
    >
      <header className="section-heading">
        <h1 id="contact-title">Contact</h1>
      </header>
      <div className="contact-body">
        <ul className="email-list" aria-label="Email addresses">
          {profile.emails.map(({ label, address }) => (
            <li key={address}>
              <span className="email-label">{label}</span>
              <a className="email-link" href={"mailto:" + address} aria-label={label + ": " + address}>
                {address}
              </a>
              <CopyEmail email={address} />
            </li>
          ))}
        </ul>
        <div className="contact-links">
          {socials.map(([label, href]) => (
            <a className="text-link" href={href} key={label}>
              {label} <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
