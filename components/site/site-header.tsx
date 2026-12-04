import Link from "next/link";
import { Logo } from "./logo";
import { NavLink } from "./nav-link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-paper/80 backdrop-blur-xl">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-6">
        <Link
          href="/"
          className="rounded-sm text-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
        >
          <Logo />
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-6">
          <NavLink href="/catalog">Catalog</NavLink>
          <Link
            href="/#about"
            className="rounded-sm text-[13px] font-medium text-moss transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          >
            About
          </Link>
        </nav>
      </div>
    </header>
  );
}
