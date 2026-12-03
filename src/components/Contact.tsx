import { Button } from "@/components/ui/button";

const links = [
  { label: "GitHub", href: "https://github.com/Nidhal-Abidi" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/nidhalabidi/" },
  { label: "Email", href: "mailto:labidinidhal23@gmail.com" },
];

const Contact = () => {
  return (
    <section id="contact" className="py-32 px-8">
      <div className="max-w-[1400px] mx-auto text-center">
        <h2 className="label-caps mb-10">Contact</h2>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
          <Button variant="hero">
            {/* TODO: public/Nidhal-Labidi-CV.pdf is not in the repo yet. Nidhal will add it. */}
            <a href="/Nidhal-Labidi-CV.pdf">Download CV</a>
          </Button>
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              {...(link.href.startsWith("mailto:")
                ? {}
                : { target: "_blank", rel: "noopener noreferrer" })}
              className="label-caps hover:text-foreground transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
