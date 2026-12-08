const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'contact', label: 'Contact' },
];

/** Plain anchor links: they work without JavaScript and crawlers can follow them. */
export default function MenuNavigation({ activeSection }: { activeSection: string }) {
  return (
    <nav className="rise fixed top-0 right-0 z-50 p-6 md:p-12" style={{ animationDelay: '0.5s' }} aria-label="Main navigation">
      <ul className="flex flex-col items-end gap-4 md:gap-6 text-xs sm:text-sm tracking-[0.15em] sm:tracking-[0.2em] uppercase">
        {navItems.map((item) => {
          const active = activeSection === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active ? 'true' : undefined}
                className={`relative font-light transition-colors duration-300 ${
                  active ? 'text-foreground' : 'text-foreground/40 hover:text-foreground/70 active:text-foreground'
                }`}
              >
                <span
                  className={`absolute -left-2 sm:-left-3 top-1/2 -translate-y-1/2 w-1 sm:w-1.5 h-1 sm:h-1.5 bg-accent transition-opacity duration-300 ${
                    active ? 'opacity-100' : 'opacity-0'
                  }`}
                />
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
