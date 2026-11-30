import type { Metadata } from "next";
import "./globals.css";
import DotMesh from "./components/DotMesh";
import Navbar from "./components/Navbar";

const description =
  "Abraham Belayneh is a software engineer, designer and photographer based in San Francisco.";
export const metadata: Metadata = {
  metadataBase: new URL("https://my-port-one-xi.vercel.app"),
  title: "Abraham Belayneh | Engineering & visual work",
  description,
  openGraph: {
    title: "Abraham Belayneh",
    description,
    images: ["/portfolio-preview.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Abraham Belayneh",
    description,
    images: ["/portfolio-preview.png"],
  },
};
const initialize = `try{const t=localStorage.getItem('appearance');if(t==='dark'||t==='light')document.documentElement.dataset.theme=t;if(localStorage.getItem('motion')==='paused')document.documentElement.dataset.paused='true'}catch{}`;
export default function Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initialize }} />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <DotMesh />
        <Navbar />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
      </body>
    </html>
  );
}
