import Terrain from "../components/terrain";

export default function Hero() {
  return (
    <Terrain>
      <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-white via-white/95 via-55% to-transparent px-5 pt-12 pb-12 md:bg-none md:px-10 md:pb-16 min-[560px]:landscape:bg-none">
        <div className="mx-auto max-w-6xl md:px-5">
          <h1
            id="hero-title"
            className="font-display text-[clamp(3.75rem,min(12vw,19svh),10.5rem)] leading-[0.84] font-semibold tracking-[-0.055em] text-black"
          >
            Philipp
            <br />
            <span className="font-normal text-sky-700">Page</span>
          </h1>

          <p className="mt-6 text-base tracking-tight text-gray-700 sm:text-lg md:mt-8 lg:text-2xl">
            Senior AI Engineer at{" "}
            <a href="https://aws.amazon.com/" className="font-medium text-black transition-colors hover:text-sky-700">
              AWS
            </a>{" "}
            <span className="whitespace-nowrap">in Zürich</span>
          </p>
        </div>
      </div>
    </Terrain>
  );
}
