"use client";

import { useState, useEffect, useRef } from "react";
import {
  NAV_ITEMS,
  CustomCursor,
  Nav,
  Home,
  About,
  Volunteer,
  Projects,
  Art,
  Contact,
} from "./components";

export default function Page() {
  const [current, setCurrent] = useState("home");
  const mainRef = useRef(null);

  const onNav = (id) => {
    setCurrent(id);
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    const updateCurrentSection = () => {
      const viewportTop = window.scrollY + 120;
      const viewportBottom = window.scrollY + window.innerHeight - 120;
      let bestMatch = { id: "home", overlap: -1 };

      NAV_ITEMS.forEach((item) => {
        const section = document.getElementById(item.id);
        if (!section) return;

        const sectionTop = section.offsetTop;
        const sectionBottom = sectionTop + section.offsetHeight;
        const overlapStart = Math.max(viewportTop, sectionTop);
        const overlapEnd = Math.min(viewportBottom, sectionBottom);
        const overlap = Math.max(0, overlapEnd - overlapStart);

        if (overlap > bestMatch.overlap) {
          bestMatch = { id: item.id, overlap };
        }
      });

      setCurrent((prev) => (prev === bestMatch.id ? prev : bestMatch.id));
    };

    updateCurrentSection();
    window.addEventListener("scroll", updateCurrentSection, { passive: true });
    window.addEventListener("resize", updateCurrentSection);

    return () => {
      window.removeEventListener("scroll", updateCurrentSection);
      window.removeEventListener("resize", updateCurrentSection);
    };
  }, []);

  return (
    <>
      <CustomCursor />
      <Nav current={current} onNav={onNav} />
      <main className="main-content" ref={mainRef}>
        <Home />
        <About />
        <Projects />
        <Volunteer />
        <Art />
        <Contact />
      </main>
    </>
  );
}
