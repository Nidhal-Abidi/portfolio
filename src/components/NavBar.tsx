const navItems = ["About", "Projects", "Skills", "Contact"];

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm">
      <div className="max-w-[1400px] mx-auto px-8 flex items-center justify-between h-16">
        <a href="#" className="font-serif text-xl font-medium tracking-tight">
          Nidhal Labidi
        </a>
        <div className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="label-caps hover:text-foreground transition-colors duration-200"
            >
              {item}
            </a>
          ))}
        </div>
      </div>
      <div className="rule" />
    </nav>
  );
};

export default Navbar;
