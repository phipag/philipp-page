import "server-only";

import { ExternalLink } from "../components/external-link";

export default function Intro() {
  return (
    <div className="max-w-2xl space-y-5 text-lg leading-relaxed">
      <p className="text-xl leading-relaxed tracking-[-0.015em] text-black md:text-2xl">
        I’m Philipp. I build AI agents for software developers at AWS in Zürich. I lead the open source project{" "}
        <ExternalLink
          href="https://github.com/aws-powertools/powertools-lambda-java"
          text="Powertools for AWS Lambda (Java)"
        />
        .
      </p>
      <p className="text-gray-600">
        Before I worked on developer tools, I wrote networking software that connects customers’ data centers to AWS
        through <ExternalLink href="https://aws.amazon.com/outposts/" text="AWS Outposts" />. I’ve also spent more than
        five years freelancing, helping clients decide what to build in the cloud and how to keep costs down.
      </p>
    </div>
  );
}
