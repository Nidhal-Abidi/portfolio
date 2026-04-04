import { Button } from "@/components/ui/button";

const Contact = () => {
  return (
    <section id="contact" className="py-32 px-8">
      <div className="max-w-[1400px] mx-auto text-center">
        <h2 className="font-serif text-4xl md:text-6xl font-medium leading-[1.1] mb-8">
          Let's build something{" "}
          <span className="accent-italic">that works.</span>
        </h2>
        <Button variant="hero">
          <a
            href="https://www.linkedin.com/in/nidhalabidi/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Get in touch
          </a>
        </Button>
      </div>
    </section>
  );
};

export default Contact;
