"use client";

import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useId, useState } from "react";

export default function ReadMore({ children }: Readonly<{ children: React.ReactNode }>) {
  const [expanded, setExpanded] = useState(false);
  const panelId = useId();

  return (
    <div className="mt-2">
      <button
        type="button"
        className="-ml-3 control cursor-pointer gap-2 text-sky-700"
        aria-expanded={expanded}
        aria-controls={panelId}
        onClick={() => setExpanded((open) => !open)}
      >
        {expanded ? "Read less" : "Read more"}
        <FontAwesomeIcon
          icon={faChevronDown}
          className={`text-xs motion-safe:transition-transform motion-safe:duration-200 ${expanded ? "rotate-180" : ""}`}
        />
      </button>
      <div
        id={panelId}
        inert={!expanded}
        className={`grid motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-220 motion-safe:ease-(--ease-alpine) ${expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="space-y-3 pt-3">{children}</div>
        </div>
      </div>
    </div>
  );
}
