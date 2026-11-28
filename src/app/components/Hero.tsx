import WavyBackground from "../WavyBackground";
import { MotionControl } from "./Navbar";

export default function Hero() {
  return (
    <section id="home" aria-labelledby="hero-name">
      <div className="intro">
        <div className="location">
          <i /> San Francisco, CA
        </div>
        <h1 id="hero-name">
          Abraham
          <br />
          Belayneh<span>.</span>
        </h1>
        <p>
          Software engineer at Snap.
          <br />
          Designer and photographer.
        </p>
        <div className="intro-links">
          <a href="#work">
            Explore work <span>↓</span>
          </a>
          <a href="#contact">
            Contact <span>↘</span>
          </a>
        </div>
      </div>
      <figure>
        <div className="field">
          <WavyBackground />
        </div>
        <figcaption>
          <span>
            <b>Fig. 01</b> &nbsp; Contour study
          </span>
          <MotionControl />
        </figcaption>
      </figure>
    </section>
  );
}
