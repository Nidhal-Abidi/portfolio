import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="pt-32 pb-24 px-8">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-16 items-start">
        <div>
          <p className="label-caps mb-8">Software Engineer</p>
          <h1 className="font-serif text-[clamp(3rem,8vw,7rem)] font-medium leading-[0.95] tracking-tight mb-6">
            Building at the
            <br />
            <span className="accent-italic">edge of AI.</span>
          </h1>
          <div className="flex items-center gap-6 mt-12">
            <Button variant="hero">
              <a
                href="https://www.linkedin.com/in/nidhalabidi/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Get in touch
              </a>
            </Button>
            <span className="hidden md:block text-muted-foreground text-sm max-w-64 leading-relaxed">
              Full-stack engineer building AI-powered products. Currently at
              synsugar GmbH, Passau.
            </span>
          </div>
        </div>
        <div className="hidden lg:flex flex-col items-end gap-4 pt-4">
          <div className="text-right">
            <p className="label-caps mb-1">Currently</p>
            <p className="font-serif text-lg">
              synsugar · University of Passau
            </p>
          </div>
          <div className="rule w-72 my-4" />
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <span className="w-6 h-px bg-muted-foreground inline-block" />
              Next.js · TypeScript · React
            </li>
            <li className="flex items-center gap-2">
              <span className="w-6 h-px bg-muted-foreground inline-block" />
              Vercel AI SDK · Supabase · Azure
            </li>
            <li className="flex items-center gap-2">
              <span className="w-6 h-px bg-muted-foreground inline-block" />
              Docker · PostgreSQL · Prisma
            </li>
          </ul>
        </div>
      </div>
      <div className="rule mt-24" />
    </section>
  );
}
