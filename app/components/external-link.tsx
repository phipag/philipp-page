export interface ExternalLinkProps {
  readonly href: string;
  readonly text: string;
}

export function ExternalLink({ href, text }: Readonly<ExternalLinkProps>) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-medium text-black underline decoration-gray-300 decoration-1 underline-offset-[0.22em] transition-colors duration-300 hover:text-sky-700 hover:decoration-sky-500"
    >
      {text}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
