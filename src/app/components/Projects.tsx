import WorkFragment from "./WorkFragment";
import { profile, workGroups } from "../portfolio";

export default function Projects() {
  return (
    <section
      className="content-section work-section"
      id="work"
      aria-labelledby="work-title"
    >
      <WorkFragment />
      <header className="section-heading">
        <h1 id="work-title">Work index</h1>
        <p className="interests">
          Current interests
          <br />
          <strong>{profile.interests.join(" / ")}</strong>
        </p>
      </header>
      {workGroups.map((group) => (
        <section
          className="work-group"
          key={group.id}
          id={group.id}
          aria-labelledby={group.id + "-title"}
        >
          <h2 id={group.id + "-title"}>{group.label}</h2>
          {group.items.map((item) => (
            <details className="work-item" key={item.id}>
              <summary className="work-row">
                <span className="work-title">{item.title}</span>
                {group.id !== "building-next" && (
                  <span className="work-meta">
                    {item.organization}
                    <span className="work-date">{item.date}</span>
                  </span>
                )}
                <span aria-hidden="true" className="row-indicator">
                  +
                </span>
              </summary>
              <div className="work-detail" id={item.id}>
                {item.role && (
                  <p className="work-role">
                    {item.role} · {item.organization}
                  </p>
                )}
                <p>{item.contribution}</p>
                <a className="text-link" href={item.link.href}>
                  {item.link.label} <span aria-hidden="true">↗</span>
                </a>
                <a
                  className="detail-permalink"
                  href={"#" + item.id}
                  aria-label={
                    "Permalink to " + item.organization + " " + item.title
                  }
                >
                  Permalink
                </a>
              </div>
            </details>
          ))}
        </section>
      ))}
    </section>
  );
}
