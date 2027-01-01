import { faAws } from "@fortawesome/free-brands-svg-icons";
import { faChalkboardTeacher, faUniversity } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { ExternalLink } from "../components/external-link";
import ReadMore from "../components/read-more";
import Timeline, { TimelineEntry } from "../components/timeline";

const BODY = "leading-relaxed text-gray-600";

export default function RecentExperience() {
  return (
    <Timeline>
      <TimelineEntry
        title="Senior AI Engineer, Amazon Web Services"
        date="January 2026 – present"
        icon={<FontAwesomeIcon icon={faAws} />}
        current
      >
        <p className={BODY}>
          I lead the development of an internal AI system for AWS field teams. I also work with customers to integrate
          autonomous agents into their software development workflows. I joined the team as an AI Engineer and was
          promoted to Senior AI Engineer in October 2026.
        </p>
        <ReadMore>
          <p className={BODY}>
            I lead the technical work and write code alongside the team. We decide what an agent can access, when it can
            act on its own and when it should ask for help.
          </p>
          <p className={BODY}>
            One of my working principles is to measure everything. I use A/B tests and model evaluations to catch
            regressions before rolling out changes and monitor how agents behave in production. We close the feedback
            loop by automatically feeding user feedback directly into our engineering backlog.
          </p>
        </ReadMore>
      </TimelineEntry>

      <TimelineEntry
        title="Solutions Architecture Engineer, Amazon Web Services"
        date="December 2024 – January 2026"
        icon={<FontAwesomeIcon icon={faAws} />}
      >
        <p className={BODY}>
          I created the{" "}
          <ExternalLink
            href="https://github.com/aws/aws-durable-execution-sdk-java"
            text="Lambda Durable Functions Java SDK"
          />{" "}
          and led the development of{" "}
          <ExternalLink
            href="https://github.com/aws-powertools/powertools-lambda-java"
            text="Powertools for AWS Lambda (Java)"
          />
          .
        </p>
        <ReadMore>
          <p className={BODY}>
            I designed and shipped the first release of the SDK. It lets Java developers orchestrate workflows that can
            resume after an interruption, including agentic workflows with human-in-the-loop steps.
          </p>
          <p className={BODY}>
            I led the release of{" "}
            <ExternalLink
              href="https://aws.amazon.com/blogs/compute/introducing-v2-of-powertools-for-aws-lambda-java/"
              text="Powertools for AWS Lambda (Java) v2"
            />
            , the first major release since 2020. Usage grew fourfold. I added GraalVM native image support, which
            reduced cold-start latency by up to 67.7% at the 95th percentile.
          </p>
        </ReadMore>
      </TimelineEntry>

      <TimelineEntry
        title="Software Development Engineer II, Amazon Web Services"
        date="September 2022 – December 2024"
        icon={<FontAwesomeIcon icon={faAws} />}
      >
        <p className={BODY}>
          After two internships during my master’s in Information Systems, I joined AWS full time. I worked on edge
          networking for AWS Outposts and was promoted from SDE I to SDE II in my first year.
        </p>
        <ReadMore>
          <p className={BODY}>
            I designed a distributed monitoring system for the{" "}
            <ExternalLink href="https://aws.amazon.com/edge/" text="edge networks" /> that power AWS Outposts,
            connecting AWS data centers to customers’ own infrastructure.
          </p>
          <p className={BODY}>
            I also worked on the performance and reliability of our services, from debugging memory leaks in TCP
            connection pools to designing distributed caching strategies and circuit breakers.
          </p>
        </ReadMore>
      </TimelineEntry>

      <TimelineEntry
        title="Research Assistant, University of Cologne"
        date="February 2022 – August 2022"
        icon={<FontAwesomeIcon icon={faUniversity} />}
      >
        <p className={BODY}>
          I built a generative model to simulate electric vehicle charging behavior in electricity markets. My coauthors
          and I published{" "}
          <ExternalLink
            href="https://doi.org/10.1007/978-3-031-39707-3_2"
            text="Modeling a Customer Population in Power TAC: Electric Vehicle Chargers"
          />
          .
        </p>
        <ReadMore>
          <p className={BODY}>
            The model simulates when drivers plug in their cars, how long they stay connected and how much energy they
            need. I trained a conditional Gaussian mixture model in Python using publicly available charging data.
          </p>
          <p className={BODY}>
            I implemented a sampling algorithm that generates 10,000 realistic charging sessions in 7 milliseconds and
            built a Java interface to integrate the model into{" "}
            <ExternalLink href="https://powertac.org/" text="Power TAC" />.
          </p>
        </ReadMore>
      </TimelineEntry>

      <TimelineEntry
        title="Freelance Software Engineer"
        date="March 2018 – November 2021"
        icon={<FontAwesomeIcon icon={faChalkboardTeacher} />}
      >
        <p className={BODY}>
          I built and maintained an online learning platform and developed desktop software to automate aviation audits.
        </p>
        <ReadMore>
          <p className={BODY}>
            I built the learning platform with React and Laravel and automated deployments to Google Kubernetes Engine.
          </p>
          <p className={BODY}>
            For the auditing software, I worked with academic experts to understand how aviation audits are conducted
            and automated the process from start to finish.
          </p>
        </ReadMore>
      </TimelineEntry>
    </Timeline>
  );
}
