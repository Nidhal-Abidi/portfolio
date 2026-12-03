const Footer = () => {
  return (
    <footer>
      <div className="rule" />
      <div className="max-w-[1400px] mx-auto px-8 py-8 flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Nidhal Labidi
        </p>
        <div className="flex flex-wrap items-center gap-6">
          <a
            href="https://github.com/Nidhal-Abidi"
            target="_blank"
            rel="noopener noreferrer"
            className="label-caps hover:text-foreground transition-colors duration-200"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/nidhalabidi/"
            target="_blank"
            rel="noopener noreferrer"
            className="label-caps hover:text-foreground transition-colors duration-200"
          >
            LinkedIn
          </a>
          <a
            href="mailto:labidinidhal23@gmail.com"
            className="label-caps hover:text-foreground transition-colors duration-200"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
