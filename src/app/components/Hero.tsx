import Link from "next/link";
import WavyBackground from "../WavyBackground";
import Study from "./Study";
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
          <p>
            I build iOS systems at Snap and explore design and photography
            through ALTERA Studios.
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
