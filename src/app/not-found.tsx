import Link from "next/link";

export default function NotFound() {
  return (
    <section className="content-section">
      <header className="section-heading">
        <h1>Page not found</h1>
      </header>
      <div className="intro-links">
        <Link href="/">Return home</Link>
        <Link href="/work">Open work index</Link>
      </div>
    </section>
  );
}
