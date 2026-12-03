const Footer = () => {
  return (
    <footer>
      <div className="rule" />
      <div className="site-container flex flex-wrap items-center justify-between gap-4 py-8">
        <p className="text-xs text-quiet">© {new Date().getFullYear()} Nidhal Labidi</p>
        <a
          href="#top"
          className="inline-flex min-h-11 items-center text-xs text-quiet underline decoration-border underline-offset-4 hover:text-foreground hover:decoration-foreground motion-safe:transition-colors motion-safe:duration-200 focus-ring"
        >
          Back to top
        </a>
      </div>
    </footer>
  );
};

export default Footer;
