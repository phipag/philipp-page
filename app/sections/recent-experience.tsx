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
          I build AI agents that automate parts of the software development lifecycle. I work with customers to bring
          these agents into production, with a focus on security, reliability and evaluation. I joined the team as an AI
          Engineer in January 2026 and was promoted to Senior AI Engineer in October 2026.
        </p>
        <ReadMore>
          <p className={BODY}>
            I lead the technical work and write code alongside the team. We decide what an agent can access, when it can
            act on its own and when it should ask for help.
          </p>
          <p className={BODY}>
            One of my working principles is to measure everything. I use agent evaluations to check that agents behave
            as intended and catch regressions before rolling out changes. I keep monitoring their behavior in
            production.
          </p>
        </ReadMore>
      </TimelineEntry>

      <TimelineEntry
        title="SA Engineer, Amazon Web Services"
        date="December 2024 – January 2026"
        icon={<FontAwesomeIcon icon={faAws} />}
      >
        <p className={BODY}>
          I led development of{" "}
          <ExternalLink
            href="https://github.com/aws-powertools/powertools-lambda-java"
            text="Powertools for AWS Lambda (Java)"
          />
          , an open source project that helps developers build serverless applications.
        </p>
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
            I wrote software that connects AWS data centers to{" "}
            <ExternalLink href="https://aws.amazon.com/edge/" text="edge networks" />, including customers’ own data
            centers.
          </p>
          <p className={BODY}>
            I worked in Python, TypeScript, Java and Rust. We used AWS CDK to manage infrastructure across Lambda, ECS,
            SQS and CloudWatch.
          </p>
        </ReadMore>
      </TimelineEntry>

      <TimelineEntry
        title="Student Research Assistant, University of Cologne"
        date="February 2022 – August 2022"
        icon={<FontAwesomeIcon icon={faUniversity} />}
      >
        <p className={BODY}>
          I studied electric vehicle charging and electricity markets. My coauthors and I published{" "}
          <ExternalLink
            href="https://doi.org/10.1007/978-3-031-39707-3_2"
            text="Modeling a Customer Population in Power TAC: Electric Vehicle Chargers"
          />
          .
        </p>
        <ReadMore>
          <p className={BODY}>
            I built a model for <ExternalLink href="https://powertac.org/" text="Power TAC" /> that simulates when
            drivers charge their cars, how long they stay plugged in and how much energy they need. I fit a conditional
            Gaussian mixture model to open data so the simulation could generate realistic sessions for each hour of the
            day.
          </p>
          <p className={BODY}>
            Power TAC had to generate thousands of events quickly. I chose a Gaussian mixture because I could calculate
            the conditional distributions directly. I implemented the model in Java with Spring, and the 2022
            competition used it to simulate 10,000 chargers.
          </p>
        </ReadMore>
      </TimelineEntry>

      <TimelineEntry
        title="Consultant and Product Owner, Hanseatic Consulting"
        date="March 2018 – November 2021"
        icon={<FontAwesomeIcon icon={faChalkboardTeacher} />}
      >
        <p className={BODY}>
          I joined <ExternalLink href="https://hanseaticconsulting.de" text="Hanseatic Consulting" /> as a consultant
          and later led a team and took on product ownership.
        </p>
        <ReadMore>
          <p className={BODY}>
            I led development of an online learning platform for an aerospace client using React and Laravel. I
            automated deployments to Google Kubernetes Engine as the platform grew to nearly 10,000 customers.
          </p>
        </ReadMore>
      </TimelineEntry>
    </Timeline>
  );
}
