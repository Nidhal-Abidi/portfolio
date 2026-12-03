const projects = [
  {
    num: "01",
    title: "Price Trail",
    date: "Nov 2026 — Present",
    summary:
      "A public, evidence-backed price history for AI APIs, built from official pricing pages that are fetched every six hours, hashed, and archived to the Wayback Machine.",
    decision:
      "An append-only data model where corrections create new records instead of overwriting history.",
    tech: "Next.js · TypeScript · PostgreSQL · Drizzle · Auth.js · Vercel",
    // TODO: add Price Trail source repository URL
    code: undefined,
    demo: "https://pricetrail.labidi.dev",
  },
  {
    num: "02",
    title: "Pixel World (Prototype)",
    date: "Nov 2026 — Present",
    summary:
      "An AI agent that builds interactive 3D scenes from chat by placing pre-made assets (roads, buildings, NPCs) with typed tools instead of generating code.",
    decision:
      "Pre-render scene validation with up to four automatic repair rounds, plus a 12-prompt evaluation harness comparing an open-weight model with a frontier model.",
    tech: "React Three Fiber · Three.js · Vercel AI SDK · Zod",
    // TODO: add Pixel World source repository URL
    // TODO: add Pixel World demo URL
    code: undefined,
    demo: undefined,
  },
  {
    num: "03",
    title: "Language Whisperer",
    date: "Apr 2025 — Jul 2025",
    summary:
      "A fully local voice-based language practice app (Dockerized Whisper STT, Ollama LLM, Kokoro TTS).",
    decision: "Zod-validated conversation flows in the Express backend.",
    tech: "Docker · Ollama · TypeScript · Express · React",
    code: "https://github.com/Nidhal-Abidi/languageWhisperer",
    demo: "https://youtu.be/N1xC4Fe5imU",
  },
];

const GithubIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
  </svg>
);

const DemoIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

const linkClass =
  "inline-flex items-center gap-1.5 text-xs font-medium tracking-wide text-foreground/70 hover:text-accent border border-border hover:border-accent rounded px-3 py-1.5 transition-colors duration-200";

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-8">
      <div className="max-w-[1400px] mx-auto">
        <h2 className="label-caps mb-16">Selected Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
          {projects.map((project, i) => (
            <div
              key={project.num}
              className="group relative border-t border-border pt-8 pb-12 md:pr-8 transition-colors duration-300"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="flex items-start justify-between mb-6">
                <span className="project-number">{project.num}</span>
                <span className="label-caps mt-2">{project.date}</span>
              </div>

              <h3 className="font-serif text-2xl font-medium mb-4 group-hover:text-accent transition-colors duration-200">
                {project.title}
              </h3>

              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                {project.summary}
              </p>

              <p className="text-xs text-muted-foreground/70 mb-4">
                {project.tech}
              </p>

              <p className="text-sm text-foreground/80 leading-relaxed mb-6">
                {project.decision}
              </p>

              {project.code || project.demo ? (
                <div className="flex flex-wrap items-center gap-3">
                  {project.code ? (
                    <a
                      href={project.code}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                      aria-label={`View source code for ${project.title}`}
                    >
                      <GithubIcon />
                      Code
                    </a>
                  ) : null}

                  {project.demo ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                      aria-label={`View live demo for ${project.title}`}
                    >
                      <DemoIcon />
                      Demo
                    </a>
                  ) : null}
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </div>
      <div className="rule mt-24 max-w-[1400px] mx-auto" />
    </section>
  );
};

export default Projects;
