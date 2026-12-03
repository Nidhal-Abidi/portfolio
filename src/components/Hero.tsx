import nidhalPhoto from "@/assets/nidhal-photo.jpg";
import nidhalPhotoWebp from "@/assets/nidhal-photo.webp";

const links = [
  { label: "GitHub", href: "https://github.com/Nidhal-Abidi" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/nidhalabidi/" },
  { label: "Email", href: "mailto:labidinidhal23@gmail.com" },
];

const heroImageClassName =
  "w-full max-w-[280px] lg:max-w-[420px] aspect-square object-cover";

export default function Hero() {
  return (
    <section className="pt-32">
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-16 items-start">
          <div>
            <p className="label-caps mb-8">Software Engineer</p>
            <h1 className="font-serif text-[clamp(3rem,8vw,7rem)] font-medium leading-[0.95] tracking-tight mb-6">
              Building at the
              <br />
              <span className="accent-italic">edge of AI.</span>
            </h1>
            <p className="text-muted-foreground text-sm max-w-xl leading-relaxed">
              Software engineer building AI-powered applications. M.Sc. student
              in Artificial Intelligence at the University of Passau.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4 mt-12">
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
          <div className="flex justify-center lg:justify-end">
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
            <picture>
              <source srcSet={nidhalPhotoWebp} type="image/webp" />
              <img
                src={nidhalPhoto}
                alt="Nidhal Labidi"
                width={420}
                height={420}
                decoding="async"
                fetchPriority="high"
                className={heroImageClassName}
                style={{ clipPath: "url(#tv-clip)" }}
              />
            </picture>
          </div>
        </div>
        <div className="rule mt-24" />
      </div>
    </section>
  );
}