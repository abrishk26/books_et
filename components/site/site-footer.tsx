import Link from "next/link";
import { FaFacebookF, FaInstagram, FaTelegram, FaTiktok } from "react-icons/fa6";
import { Logo } from "./logo";

// TODO: replace the "#" placeholders with real profile URLs and drop the platforms you don't use.
const socials = [
  { label: "Telegram", href: "#", Icon: FaTelegram },
  { label: "Instagram", href: "#", Icon: FaInstagram },
  { label: "Facebook", href: "#", Icon: FaFacebookF },
  { label: "TikTok", href: "#", Icon: FaTiktok },
];

const exploreLinks = [
  { label: "Browse the catalog", href: "/catalog" },
  { label: "New arrivals", href: "/#new-arrivals" },
  { label: "Home", href: "/" },
];

// TODO: point these at real pages, or remove the ones you don't have yet.
const helpLinks = [
  { label: "Contact us", href: "/contact" },
  { label: "FAQ", href: "/faq" },
  { label: "Terms and privacy", href: "/terms" },
];

const heading = "font-mono text-[11px] font-medium tracking-[0.14em] text-cream/70 uppercase";
const link =
  "rounded-sm text-sm text-cream/80 transition-colors hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sun";

export function SiteFooter() {
  return (
    <footer id="about" className="bg-brand text-cream">
      {/*
        Desktop: three equal-width columns (max-w-4xl, centered on the page) with left-aligned
        content. The cells are symmetric around the page's center line, the same line as the
        centered wordmark below. Mobile: stacked, brand first.
      */}
      <div className="mx-auto grid max-w-4xl px-6 py-8 md:grid-cols-3 md:py-12">
        <nav
          aria-label="Explore"
          className="border-b border-cream/20 py-6 md:border-b-0 md:px-6 md:py-0"
        >
          <h2 className={heading}>Explore</h2>
          <ul className="mt-4 space-y-3">
            {exploreLinks.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className={link}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Help" className="py-6 md:border-l md:border-cream/20 md:px-6 md:py-0">
          <h2 className={heading}>Help</h2>
          <ul className="mt-4 space-y-3">
            {helpLinks.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className={link}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="order-first border-b border-cream/20 pb-6 md:order-0 md:border-b-0 md:border-l md:px-6 md:pb-0">
          <Link
            href="/"
            className="inline-block rounded-sm text-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sun"
          >
            <Logo accentClassName="text-sun" />
          </Link>
          <p className="mt-2 max-w-64 text-sm leading-relaxed text-cream/75">
            New and used books, reserved online and picked up in person.
          </p>

          <ul className="mt-4 flex gap-2">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex size-9 items-center justify-center rounded-full border border-cream/30 text-cream transition-colors hover:bg-cream/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sun"
                >
                  <Icon aria-hidden="true" className="size-4.5" />
                </a>
              </li>
            ))}
          </ul>

          <p className="mt-5 font-mono text-[11px] tracking-wider text-cream/70 uppercase">
            &copy; books.et · Addis Ababa
          </p>
        </div>
      </div>

      {/* Big wordmark: sized from its container width (cqw), centered, cropped at the bottom, faded into the green */}
      <div aria-hidden="true" className="relative overflow-hidden border-t border-cream/20">
        <div className="@container mx-auto max-w-6xl px-6">
          {/* text-center: the text is narrower than its box, so without it the word sits to the left.
              pr-[0.07em] offsets the trailing negative letter-spacing so it is optically centered. */}
          <div className="mt-2.5 mb-[-0.13em] pr-[0.07em] text-center text-[23cqw] leading-[0.8] font-extrabold tracking-[-0.07em] whitespace-nowrap select-none">
            books<span className="text-sun">.et</span>
          </div>
        </div>
        <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-transparent from-25% to-brand/80" />
      </div>
    </footer>
  );
}
