const links = [
  {
    label: "GitHub",
    href: "https://github.com/Nidhal-Abidi",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/nidhalabidi/",
  },
  {
    label: "labidinidhal23@gmail.com",
    href: "mailto:labidinidhal23@gmail.com",
  },
];

const linkClass =
  "inline-flex min-h-11 items-center text-sm text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground motion-safe:transition-colors motion-safe:duration-200 focus-ring";

const Contact = () => {
  return (
    <section id="contact" className="section section-close">
      <div className="site-container">
        <h2 className="label-caps section-label">Contact</h2>
        <p className="text-sm leading-relaxed text-quiet">
          Feel free to reach out.
        </p>
        <ul className="mt-6 flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                {...(link.href.startsWith("mailto:")
                  ? {}
                  : { target: "_blank", rel: "noopener noreferrer" })}
                className={linkClass}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Contact;
