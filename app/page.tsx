import Link from "next/link";

export default function Home() {
  const nav = [
    { href: "/catalog", label: "Catalog" },
    { href: "#about", label: "About" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/75 shadow-sm shadow-text-primary/5 backdrop-blur-xl">
      <div className="mx-auto flex h-15 w-full max-w-6xl items-center justify-between px-6">
        <Link
          href="/"
          className="font-display text-lg font-bold tracking-[-0.06em]"
        >
          books<span className="text-accent">.et</span>
        </Link>
        <div className="flex items-center gap-4 sm:gap-6">
          <nav
            className="flex items-center gap-5 text-[13px] font-medium sm:gap-6"
            aria-label="Primary"
          >
            {nav.map((item, index) => (
              <a
                key={index}
                href={item.href}
                className="transition-colors hover:text-accent {active ? 'text-accent' : 'text-muted'}"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
