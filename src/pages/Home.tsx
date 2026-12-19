import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { About } from "../sections/About";
import { Contact } from "../sections/Contact";
import { Hero } from "../sections/Hero";
import { Journey } from "../sections/Journey";
import { Projects } from "../sections/Projects";

/** Scrolls to the section in the URL hash (e.g. arriving from /projetos/ordemo via "/#sobre"). */
function useScrollToHash() {
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(decodeURIComponent(hash.slice(1)));
    el?.scrollIntoView({ block: "start" });
  }, [hash]);
}

export function Home() {
  useScrollToHash();
  return (
    <>
      <Hero />
      <Projects />
      <About />
      <Journey />
      <Contact />
    </>
  );
}
