"use client";

import { faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import { useEffect, useRef } from "react";

import philippPageProfilePicture from "../../public/images/philipp-page.jpeg";
import uetliberg from "../../public/images/uetliberg.webp";
import { animateTerrain } from "../lib/animate-terrain";

export default function Terrain({ children }: Readonly<{ children: React.ReactNode }>) {
  const stageRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const northRef = useRef<HTMLSpanElement>(null);
  const summitRef = useRef<HTMLDivElement>(null);
  const postcardRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const portrait = portraitRef.current;
    const north = northRef.current;
    const summit = summitRef.current;
    if (!stage || !canvas || !portrait || !north || !summit) return;
    return animateTerrain(stage, canvas, portrait, north, summit);
  }, []);

  useEffect(() => {
    const dismiss = () => postcardRef.current?.hidePopover();
    window.addEventListener("scroll", dismiss);
    return () => window.removeEventListener("scroll", dismiss);
  }, []);

  return (
    <section ref={stageRef} aria-labelledby="hero-title" className="relative h-[170svh] motion-reduce:h-svh">
      <div className="sticky top-0 h-svh overflow-hidden">
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="Zürich relief map showing Uetliberg, Zürichberg, Adlisberg, Zürichsee and the AWS office on Mythenquai"
          className="absolute inset-0 h-full w-full mask-t-from-[calc(100%-9rem)] mask-t-to-[calc(100%-2rem)]"
        />

        <div
          ref={portraitRef}
          className="pointer-events-none absolute top-0 left-0 w-28 opacity-0 will-change-transform"
        >
          <Image
            className="aspect-square w-full rounded-full object-cover shadow-[0_24px_48px_-20px_rgba(0,0,0,0.45)] ring-[5px] ring-white"
            src={philippPageProfilePicture}
            alt="Portrait of Philipp Page"
            placeholder="blur"
            sizes="220px"
            preload
          />
        </div>

        <span
          ref={northRef}
          aria-hidden="true"
          className="pointer-events-none absolute top-20 right-6 flex items-center gap-1.5 font-mono text-xs text-gray-600 md:right-12"
        >
          <svg viewBox="0 0 10 14" className="h-3.5 w-2.5 fill-current">
            <path d="M5 0 10 14 5 10 0 14Z" />
          </svg>
          N
        </span>
        {children}
        <div ref={summitRef}>
          <button
            type="button"
            popoverTarget="uetliberg"
            aria-label="View Uetliberg"
            className="absolute top-(--peak-y) left-(--peak-x) h-11 w-26 -translate-x-5 -translate-y-1/2 cursor-pointer rounded-full hover:bg-sky-500/10 focus-visible:bg-sky-500/10"
          />
          <article
            ref={postcardRef}
            id="uetliberg"
            popover="auto"
            aria-labelledby="summit-title"
            className="summit-postcard fixed inset-auto top-1/2 left-1/2 m-0 max-h-[calc(100svh-2rem)] w-[min(21rem,100vw-2rem)] -translate-1/2 overflow-y-auto rounded-[2rem] bg-white shadow-[0_16px_56px_-12px_#0f172a66] ring-1 ring-black/10 md:top-[clamp(min(50svh,14rem),var(--peak-y),100svh-14rem)] md:left-[min(calc(var(--peak-x)+6rem),100vw-22rem)] md:origin-left md:translate-x-0"
          >
            <Image
              src={uetliberg}
              alt="Philipp Page on Uetliberg above Lake Zürich"
              sizes="336px"
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
            <button
              type="button"
              popoverTarget="uetliberg"
              popoverTargetAction="hide"
              aria-label="Close"
              className="absolute top-3 right-3 grid size-11 cursor-pointer place-items-center rounded-full bg-black/55 text-lg text-white ring-1 ring-white/30 backdrop-blur-xl ring-inset hover:bg-black/75"
            >
              <FontAwesomeIcon icon={faXmark} />
            </button>
            <div className="relative mx-2.5 mt-64 mb-2.5 rounded-[1.4rem] bg-white/85 px-5 py-4 text-gray-900 ring-1 ring-white/75 backdrop-blur-xl backdrop-saturate-150 ring-inset contrast-more:bg-white [@media(prefers-reduced-transparency:reduce)]:bg-white">
              <h2 id="summit-title" className="font-display text-xl font-semibold tracking-tight">
                Uetliberg
              </h2>
              <p className="mt-1 text-[0.9375rem] leading-5">
                The summit sits 871 metres above sea level. On clear days you can see across Lake Zürich to the Alps.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
