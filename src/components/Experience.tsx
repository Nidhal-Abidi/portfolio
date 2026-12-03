type Role = {
  company: string;
  title: string;
  location: string;
  dates: string;
  tags?: string[];
  bullets: string[];
};

const roles: Role[] = [
  {
    company: "synsugar",
    title: "Software Developer (Working Student)",
    location: "Passau, DE",
    dates: "Aug 2025–Present",
    tags: [
      "Next.js",
      "TypeScript",
      "CosmosDB",
      "Azure Foundry",
      "Sentry",
      "MCP",
    ],
    bullets: [
      "Extended usage metering to track costs across five service types (10 LLM features, embeddings, OCR, DeepL, transcription), with admin dashboards and exports; tracks five-figure monthly spend for enterprise tenants with 1,400+ monthly users.",
      "Designed a multi-tenant registry that syncs model metadata, pricing, MCP integrations, agents and prompts from a host tenant to local mirrors every 15 minutes.",
      "Migrated 50,000+ database records and delivered 90+ tickets in six months (about two-thirds backend); automated daily Sentry triage into tickets and draft pull requests.",
    ],
  },
  {
    company: "Compose.us GmbH",
    title: "Software Developer (Working Student)",
    location: "Landshut, DE",
    dates: "Mar 2024–Mar 2025",
    tags: ["TypeScript", "WebRTC", "GitHub Actions"],
    bullets: [
      "Redesigned Flottform's open-source TypeScript WebRTC API around events and built a Chrome extension for cross-device data transfer.",
      "Presented a GitHub Actions automation in a 60-minute talk to 100+ developers at JavaScript Craft Camp.",
    ],
  },
  {
    company: "TakiAcademy",
    title: "Software Engineering Intern",
    location: "Sousse, TN",
    dates: "Jul 2021–Aug 2021",
    bullets: [
      "Built a notification system and admin UI reaching 1,000+ students (React, Node.js, Laravel, MySQL, MongoDB).",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="site-container">
        <h2 className="label-caps section-label">Experience</h2>
        <div>
          {roles.map((role) => (
            <article
              key={role.company}
              className="grid grid-cols-1 gap-6 border-t border-border py-(--spacing-entry) md:grid-cols-[minmax(0,18rem)_1fr] md:gap-12"
            >
              <div>
                <h3 className="font-serif text-2xl font-medium">{role.company}</h3>
                <p className="mt-2 text-base text-foreground">{role.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-quiet">
                  {role.location}
                  <br />
                  {role.dates}
                </p>
                {role.tags ? (
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {role.tags.map((tag) => (
                      <li
                        key={tag}
                        className="border border-border px-2 py-1 text-sm text-quiet"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
              <ul className="max-w-[68ch] list-disc space-y-3 pl-4 text-sm leading-7 text-quiet">
                {role.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
