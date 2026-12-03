const skillGroups = [
  {
    category: "AI",
    items: [
      "Vercel AI SDK",
      "LLM tool calling",
      "evals",
      "MCP",
      "Ollama",
    ],
  },
  {
    category: "Languages & Backend",
    items: [
      "TypeScript",
      "JavaScript",
      "Python",
      "SQL",
      "Node.js",
      "PostgreSQL",
      "Drizzle",
      "Zod",
    ],
  },
  {
    category: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "Three.js / React Three Fiber"],
  },
  {
    category: "DevOps",
    items: ["Docker", "GitHub Actions", "Vercel", "Azure", "Sentry", "Git"],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-8">
      <div className="max-w-[1400px] mx-auto">
        <h2 className="label-caps mb-16">Skills & Tools</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0">
          {skillGroups.map((group) => (
            <div
              key={group.category}
              className="border-t border-border pt-6 pb-12 md:pr-8"
            >
              <h3 className="font-serif text-lg font-medium mb-6">
                {group.category}
              </h3>
              <ul className="space-y-3">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="text-sm text-muted-foreground flex items-center gap-2"
                  >
                    <span className="w-4 h-px bg-accent inline-block shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="rule mt-24 max-w-[1400px] mx-auto" />
    </section>
  );
};

export default Skills;
