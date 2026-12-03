type Role = {
  title: string;
  meta: string;
  tags?: string;
  bullets?: string[];
  summary?: string;
};

const roles: Role[] = [
  {
    title: "Software Developer (Working Student)",
    meta: "synsugar, Passau, DE · Aug 2025–Present",
    tags: "Next.js · TypeScript · CosmosDB · Azure Foundry · Sentry · MCP",
    bullets: [
      "Extended usage metering to track costs across five service types (10 LLM features, embeddings, OCR, DeepL, transcription), with admin dashboards and exports; tracks five-figure monthly spend for enterprise tenants with 1,400+ monthly users.",
      "Designed a multi-tenant registry that syncs model metadata, pricing, MCP integrations, agents and prompts from a host tenant to local mirrors every 15 minutes.",
      "Migrated 50,000+ database records and delivered 90+ tickets in six months (about two-thirds backend); automated daily Sentry triage into tickets and draft pull requests.",
    ],
  },
  {
    title: "Software Developer (Working Student)",
    meta: "Compose.us GmbH, Landshut, DE · Mar 2024–Mar 2025",
    tags: "TypeScript · WebRTC · GitHub Actions",
    bullets: [
      "Redesigned Flottform's open-source TypeScript WebRTC API around events and built a Chrome extension for cross-device data transfer.",
      "Presented a GitHub Actions automation in a 60-minute talk to 100+ developers at JavaScript Craft Camp.",
    ],
  },
  {
    title: "Software Engineering Intern",
    meta: "TakiAcademy, Sousse, TN · Jul 2021–Aug 2021",
    summary:
      "Built a notification system and admin UI reaching 1,000+ students (React, Node.js, Laravel, MySQL, MongoDB).",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-8">
      <div className="max-w-[1400px] mx-auto">
        <h2 className="label-caps mb-16">Experience</h2>
        <div>
          {roles.map((role) => (
            <article
              key={role.meta}
              className="border-t border-border py-8 grid grid-cols-1 md:grid-cols-[minmax(0,18rem)_1fr] gap-6 md:gap-12"
            >
              <div>
                <h3 className="font-serif text-2xl font-medium mb-3">
                  {role.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {role.meta}
                </p>
                {role.tags ? (
                  <p className="text-xs text-muted-foreground/70 mt-4">
                    {role.tags}
                  </p>
                ) : null}
              </div>
              {role.bullets ? (
                <ul className="space-y-3 text-sm text-muted-foreground leading-relaxed list-disc pl-4">
                  {role.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {role.summary}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
      <div className="rule mt-24 max-w-[1400px] mx-auto" />
    </section>
  );
}
