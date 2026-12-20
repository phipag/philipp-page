import "server-only";

import { ExternalLink } from "../components/external-link";

export default function Intro() {
  return (
    <div className="max-w-2xl space-y-5 text-lg leading-relaxed">
      <p className="text-xl leading-relaxed tracking-[-0.015em] text-black md:text-2xl">
        I’m Philipp. I build and run AI agents in production at AWS. I focus on how agents can help engineering teams
        build, review and maintain software.
      </p>
      <p className="text-gray-600">
        I work directly with customers, lead engineering projects and contribute to open source. Before working on AI, I
        built networking software for <ExternalLink href="https://aws.amazon.com/outposts/" text="AWS Outposts" />.
      </p>
    </div>
  );
}
