import Link from "next/link";
import WavyBackground from "../WavyBackground";
import Study from "./Study";
import { profile } from "../portfolio";
export default function Hero() {
  return (
    <section id="home">
      <Study>
        <WavyBackground />
      </Study>
      <div className="identity">
        <h1>
          Abraham
          <br />
          Belayneh
        </h1>
        <div>
          <p className="hero-statement">
            I build flagship systems for millions at Snap.
            <br />I lead{" "}
            <a className="studio-link" href={profile.links.altera}>
              ALTERA Studios
            </a>
            .
          </p>
          <div className="intro-links">
            <Link href="/work">Open work index ↗</Link>
            <Link href="/contact">Contact ↗</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
