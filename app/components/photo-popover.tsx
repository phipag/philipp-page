import { faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image, { type ImageProps } from "next/image";

interface PhotoPopoverProps {
  id: string;
  title: string;
  image: ImageProps["src"];
  alt: string;
  children: React.ReactNode;
  className?: string;
}

export default function PhotoPopover({ id, title, image, alt, children, className = "" }: Readonly<PhotoPopoverProps>) {
  const titleId = `${id}-title`;

  return (
    <article
      id={id}
      popover="auto"
      aria-labelledby={titleId}
      className={`photo-popover fixed inset-auto top-1/2 left-1/2 m-0 max-h-[calc(100svh-2rem)] w-[min(21rem,100vw-2rem)] -translate-1/2 overflow-y-auto rounded-[2rem] bg-white shadow-[0_16px_56px_-12px_#0f172a66] ring-1 ring-black/10 ${className}`}
    >
      <Image src={image} fill alt={alt} sizes="336px" className="object-cover object-top" />
      <button
        type="button"
        popoverTarget={id}
        popoverTargetAction="hide"
        aria-label="Close"
        className="absolute top-3 right-3 grid size-11 cursor-pointer place-items-center rounded-full bg-black/55 text-lg text-white ring-1 ring-white/30 backdrop-blur-xl ring-inset hover:bg-black/75 active:bg-black/90 motion-safe:transition-[background-color,scale] motion-safe:duration-150 motion-safe:active:scale-95"
      >
        <FontAwesomeIcon icon={faXmark} />
      </button>
      <div className="relative mx-2.5 mt-64 mb-2.5 rounded-[1.4rem] bg-white/85 px-5 py-4 text-gray-900 ring-1 ring-white/75 backdrop-blur-xl backdrop-saturate-150 ring-inset contrast-more:bg-white [@media(prefers-reduced-transparency:reduce)]:bg-white">
        <h2 id={titleId} className="font-display text-xl font-semibold tracking-tight">
          {title}
        </h2>
        <p className="mt-1 text-[0.9375rem] leading-5">{children}</p>
      </div>
    </article>
  );
}
