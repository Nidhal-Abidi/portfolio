const degrees = [
  {
    degree: "M.Sc. Artificial Intelligence",
    school: "Universität Passau",
    dates: "Mar 2025–Present",
  },
  {
    degree: "M.Sc. Computer Science",
    school: "Universität Passau",
    dates: "Oct 2021–Feb 2025",
  },
  {
    degree: "Engineering Degree in Computer Science",
    school: "ENSI Manouba, TN",
    dates: "Sep 2019–Sep 2021",
  },
];

const languages = [
  { name: "English", level: "C1" },
  { name: "French", level: "B2" },
  { name: "Arabic", level: "native" },
  { name: "German", level: "A2, studying toward B1" },
];

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="site-container grid grid-cols-1 items-stretch md:grid-cols-2">
        <div className="md:pr-12">
          <h2 className="label-caps section-label">Education</h2>
          <ul className="space-y-8">
            {degrees.map((item) => (
              <li
                key={`${item.degree}-${item.dates}`}
                className="md:grid md:grid-cols-[minmax(0,1fr)_auto] md:items-baseline md:gap-x-4"
              >
                <p className="font-medium text-foreground">{item.degree}</p>
                <p className="mt-1 text-sm text-quiet md:col-start-1">
                  {item.school}
                </p>
                <p className="mt-1 text-sm text-quiet md:col-start-2 md:row-start-1 md:mt-0 md:text-right md:whitespace-nowrap">
                  {item.dates}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-6 border-t border-rule pt-6 md:mt-0 md:border-t-0 md:border-l md:pt-0 md:pl-12">
          <h2 className="label-caps section-label">Languages</h2>
          <ul className="space-y-2 text-sm leading-relaxed">
            {languages.map((language) => (
              <li key={language.name}>
                <span className="text-foreground">{language.name}</span>
                <span className="text-quiet">: {language.level}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
