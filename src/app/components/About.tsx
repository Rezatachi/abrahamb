import { profile } from "../portfolio";

export default function About() {
  return (
    <section
      className="content-section info-section"
      id="info"
      aria-labelledby="about"
    >
      <header className="section-heading">
        <h1 id="about">Info</h1>
      </header>
      <div className="info-body">
        {profile.bio.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <a className="text-link" href={profile.resume}>
          View résumé (PDF) <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}
