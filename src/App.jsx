import { useCallback, useEffect, useState } from "react";
import { prefersReducedMotion, useRevealOnScroll, useScrollingFlag } from "./hooks";
import Loader from "./components/Loader";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Work from "./components/Work";
import Research from "./components/Research";
import Experience from "./components/Experience";
import Toolkit from "./components/Toolkit";
import About from "./components/About";
import Contact, { Footer } from "./components/Contact";
import Palette from "./components/Palette";

const INTRO_KEY = "am:intro-seen";

function introAlreadySeen() {
  if (prefersReducedMotion()) return true;
  try {
    return sessionStorage.getItem(INTRO_KEY) === "1";
  } catch {
    return false;
  }
}

export default function App() {
  const [ready, setReady] = useState(introAlreadySeen);
  useRevealOnScroll();
  useScrollingFlag();

  const finishIntro = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {
      // private mode, whatever
    }
    setReady(true);
  }, []);

  useEffect(() => {
    console.log(
      "%c hey, you opened the console. %c\n\nThis site is hand-written React, no template.\nSource: https://github.com/AmanMalik2004/portfolio",
      "background:#ff5b1f;color:#141413;font:600 13px monospace;padding:4px 6px",
      "font:12px monospace",
    );
  }, []);

  return (
    <>
      {!ready && <Loader onDone={finishIntro} />}
      <a href="#main" className="skip mono">
        Skip to content
      </a>
      <Nav />
      <main id="main" className={ready ? "is-ready" : ""}>
        <Hero />
        <Marquee />
        <Work />
        <Research />
        <Experience />
        <Toolkit />
        <About />
        <Contact />
      </main>
      <Footer />
      <Palette />
      <div className="grain" aria-hidden="true" />
    </>
  );
}
