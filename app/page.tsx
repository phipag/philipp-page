import "server-only";

import ContactCard from "./sections/contact-card";
import Hero from "./sections/hero";
import Intro from "./sections/intro";
import RecentExperience from "./sections/recent-experience";

const HEADING = "text-black text-3xl font-semibold tracking-[-0.035em] md:text-4xl";
const SECTION = "border-gray-200 border-t py-16 md:py-24";
const SPLIT_SECTION = `${SECTION} grid gap-6 md:grid-cols-[1fr_2fr] md:gap-10`;

export default function Home() {
  return (
    <>
      <Hero />
      <div className="mx-auto w-full max-w-6xl px-5 md:px-10">
        <section tabIndex={-1} id="about" className={SPLIT_SECTION}>
          <h2 className={HEADING}>About me</h2>
          <Intro />
        </section>
        <section tabIndex={-1} id="experience" className={SECTION}>
          <h2 className={HEADING}>Experience</h2>
          <RecentExperience />
        </section>
        <section tabIndex={-1} id="contact" className={SPLIT_SECTION}>
          <h2 className={HEADING}>Contact</h2>
          <ContactCard />
        </section>
      </div>
    </>
  );
}
