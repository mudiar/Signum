import Link from "next/link";

const navItems = [
  { label: "The Problem", href: "/#problem" },
  { label: "Solution", href: "/#solution" },
  { label: "Features", href: "/#features" },
  { label: "Credibility", href: "/#credibility" },
  { label: "Request a demo", href: "/#request-demo" },
  { label: "Product", href: "/product" },
] as const;

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-signum-navy/98 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-3 md:px-8 lg:px-12">
        <Link
          href="/"
          className="shrink-0 text-lg font-semibold text-signum-pink transition-colors hover:text-signum-pink-hover"
          aria-label="Signum home"
        >
          Signum
        </Link>
        <nav
          className="flex min-w-0 flex-1 items-center justify-end"
          aria-label="Main navigation"
        >
          <div className="flex items-center gap-0.5 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:gap-1">
            {navItems.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className="whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-signum-grey transition-colors hover:bg-white/5 hover:text-signum-white"
              >
                {label}
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
