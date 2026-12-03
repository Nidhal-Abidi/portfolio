const degrees = [
  "M.Sc. Artificial Intelligence, Universität Passau (Mar 2025–Present)",
  "M.Sc. Computer Science, Universität Passau (Oct 2021–Feb 2025)",
  "Engineering Degree in Computer Science, ENSI Manouba, TN (Sep 2019–Sep 2021)",
];

export default function Education() {
  return (
    <section id="education" className="py-24 px-8">
      <div className="max-w-[1400px] mx-auto">
        <h2 className="label-caps mb-10">Education</h2>
        <ul className="space-y-4 mb-16">
          {degrees.map((degree) => (
            <li
              key={degree}
              className="text-sm text-muted-foreground leading-relaxed border-t border-border pt-4"
            >
              {degree}
            </li>
          ))}
        </ul>
        <h2 className="label-caps mb-6">Languages</h2>
        <p className="text-sm text-muted-foreground leading-relaxed border-t border-border pt-4">
          English (C1), French (B2), Arabic (native), German (A2, studying
          toward B1).
        </p>
      </div>
      <div className="rule mt-24 max-w-[1400px] mx-auto" />
    </section>
  );
}
