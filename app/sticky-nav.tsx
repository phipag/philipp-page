"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useRef } from "react";
import type { MouseEvent } from "react";

import { SOCIAL_LINKS } from "./lib/social-links";

const SCROLL_DURATION_MS = 320;
const SECTIONS = ["About", "Experience", "Contact"];

export default function StickyNav() {
  const animation = useRef(0);

  useEffect(() => {
    const stop = () => cancelAnimationFrame(animation.current);
    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchstart", stop, { passive: true });
    window.addEventListener("keydown", stop);
    return () => {
      stop();
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
      window.removeEventListener("keydown", stop);
    };
  }, []);

  function navigate(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || event.button !== 0) return;
    const { hash } = event.currentTarget;
    const target = document.getElementById(hash.slice(1));
    if (!target) return;
    cancelAnimationFrame(animation.current);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    event.preventDefault();
    const start = scrollY;
    const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
    const limit = document.documentElement.scrollHeight - innerHeight;
    const end = Math.max(0, Math.min(limit, start + target.getBoundingClientRect().top - offset));
    if (location.hash !== hash) history.pushState(null, "", hash);
    const started = performance.now();

    function scroll(now: number) {
      const t = Math.min(1, Math.max(0, (now - started) / SCROLL_DURATION_MS));
      window.scrollTo(0, start + (end - start) * (1 - (1 - t) ** 3));
      if (t < 1) animation.current = requestAnimationFrame(scroll);
      else target?.focus({ preventScroll: true });
    }

    animation.current = requestAnimationFrame(scroll);
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white/85 backdrop-blur-lg">
      <nav aria-label="Primary" className="mx-auto flex h-14 max-w-6xl items-center justify-between pr-3 pl-5 md:px-10">
        <a href="#main" onClick={navigate} className="control -ml-3 text-[15px] font-semibold tracking-tight">
          Philipp&nbsp;<span className="font-medium text-sky-700">Page</span>
        </a>
        <ul className="flex items-center text-gray-700">
          {SECTIONS.map((label) => (
            <li key={label} className={label === "About" ? "hidden min-[390px]:block" : ""}>
              <a className="control px-2 sm:px-3" href={`#${label.toLowerCase()}`} onClick={navigate}>
                {label}
              </a>
            </li>
          ))}
          <li aria-hidden="true" className="mx-2 hidden h-4 w-px bg-gray-200 sm:block" />
          {SOCIAL_LINKS.map((link) => (
            <li key={link.href} className="hidden sm:block">
              <a
                className="control w-10"
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${link.name} profile`}
              >
                <FontAwesomeIcon icon={link.icon} className="text-base" />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
