import "server-only";

import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { SOCIAL_LINKS } from "../lib/social-links";

export default function ContactCard() {
  return (
    <ul className="divide-y divide-gray-200">
      {SOCIAL_LINKS.map((link) => (
        <li key={link.name}>
          <a href={link.href} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-5 py-4">
            <FontAwesomeIcon
              icon={link.icon}
              className="w-6 text-xl text-gray-700 transition-colors duration-300 group-hover:text-sky-700"
            />
            <span className="text-lg font-medium tracking-[-0.02em] text-black transition-transform duration-200 ease-(--ease-alpine) motion-safe:group-hover:translate-x-1.5 md:text-xl">
              {link.name}
            </span>
            <span className="ml-auto hidden font-mono text-xs tracking-[0.08em] text-gray-600 sm:block">
              {link.handle}
            </span>
            <FontAwesomeIcon
              icon={faArrowRight}
              className="-rotate-45 text-sm text-gray-600 transition-all duration-200 ease-(--ease-alpine) group-hover:text-sky-700 motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1 max-sm:ml-auto"
            />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
