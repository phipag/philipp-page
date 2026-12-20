"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

import philippPageProfilePicture from "../../public/images/philipp-page.jpeg";
import { animateTerrain } from "../lib/animate-terrain";

export default function Terrain({ children }: Readonly<{ children: React.ReactNode }>) {
  const stageRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const northRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const portrait = portraitRef.current;
    const north = northRef.current;
    if (!stage || !canvas || !portrait || !north) return;
    return animateTerrain(stage, canvas, portrait, north);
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
            priority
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
      </div>
    </section>
  );
}
