import WorkFragment from "./WorkFragment";
import { workGroups } from "../portfolio";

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
        <div
          className="work-shortcuts"
          role="group"
          aria-label="Jump to work category"
        >
          {workGroups.map((group) => (
            <a key={group.id} href={"#" + group.id}>
              {group.label}{" "}
              <sup>{String(group.items.length).padStart(2, "0")}</sup>
            </a>
          ))}
        </div>
      </header>
      {workGroups.map((group) => (
        <section
          className="work-group"
          key={group.id}
          id={group.id}
          aria-labelledby={group.id + "-title"}
        >
          <h3 id={group.id + "-title"}>{group.label}</h3>
          {group.items.map((item) => (
            <details className="work-item" key={item.id}>
              <summary className="work-row">
                <span className="work-org">{item.organization}</span>
                <span className="work-title">{item.title}</span>
                <span className="work-date">{item.date}</span>
                <span aria-hidden="true" className="row-indicator">
                  +
                </span>
              </summary>
              <div className="work-detail" id={item.id}>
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
