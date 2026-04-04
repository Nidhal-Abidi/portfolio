import nidhalPhoto from "@/assets/nidhal-photo.jpg";

export default function About() {
  return (
    <section id="about" className="py-24 px-8">
      <div className="max-w-[1400px] mx-auto">
        <p className="label-caps mb-6">About</p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="font-serif text-4xl md:text-5xl font-medium leading-[1.1] mb-10">
              Crafting digital experiences with{" "}
              <span className="accent-italic">care & intent.</span>
            </h2>
            <div className="space-y-5 text-muted-foreground leading-relaxed max-w-prose">
              <p>I'm Nidhal, a software engineer based in Passau, Germany.</p>
              <p>
                I build full-stack applications with a focus on AI. Think LLM
                pipelines, real-time interfaces, and the backend plumbing that
                makes them actually work.
              </p>
              <p>
                Currently building AI products at{" "}
                <a
                  href="https://synsugar.ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:text-accent/80 transition-colors duration-200 font-bold"
                >
                  synsugar GmbH
                </a>
                , Passau.
              </p>
            </div>
          </div>

          <div className="flex items-start justify-center">
            <svg
              width="0"
              height="0"
              style={{ position: "absolute" }}
              aria-hidden="true"
            >
              <defs>
                <clipPath id="tv-clip" clipPathUnits="objectBoundingBox">
                  <path d="M0.5,0 C0.768,0,0.894,0.056,0.919,0.081 C0.944,0.106,1,0.242,1,0.505 C1,0.768,0.947,0.891,0.919,0.919 C0.891,0.947,0.768,1,0.5,1 C0.202,1,0.11,0.948,0.081,0.919 C0.052,0.89,0,0.768,0,0.5 C0,0.232,0.053,0.109,0.081,0.081 C0.109,0.053,0.232,0,0.5,0" />
                </clipPath>
              </defs>
            </svg>
            <img
              src={nidhalPhoto}
              alt="Nidhal Labidi"
              className="w-full max-w-[420px] aspect-square object-cover"
              style={{ clipPath: "url(#tv-clip)" }}
            />
          </div>
        </div>
      </div>
      <div className="rule mt-24 max-w-[1400px] mx-auto" />
    </section>
  );
}
