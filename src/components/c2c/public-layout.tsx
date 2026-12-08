import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Brand } from "./brand";

const links = [
  { label: "Home", to: "/" },
  { label: "Find jobs", to: "/candidate/jobs" },
  { label: "For employers", to: "/company" },
  { label: "How it works", to: "/how-it-works" },
  { label: "About us", to: "/about" },
] as const;
export function PublicLayout({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
      <header className="public-header">
        <div className="page-width flex items-center justify-between gap-6">
          <Brand />
          <nav className="desktop-nav" aria-label="Main navigation">
            {links.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="nav-link"
                activeProps={{ className: "nav-link active" }}
                activeOptions={{ exact: true }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="header-actions flex items-center gap-4">
            <Button variant="ghost" asChild>
              <Link to="/candidate/login">Log in</Link>
            </Button>
            <Button asChild>
              <Link to="/candidate/register">
                Get started <ArrowUpRight />
              </Link>
            </Button>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="mobile-only"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </header>
      {menuOpen && (
        <nav
          className="border-b border-border bg-background px-5 py-5 flex flex-col gap-5"
          aria-label="Mobile navigation"
        >
          {links.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="nav-link"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <div className="flex gap-3">
            <Button variant="outline" asChild>
              <Link to="/candidate/login">Log in</Link>
            </Button>
            <Button asChild>
              <Link to="/candidate/register">
                Get started <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </nav>
      )}
      <main>{children}</main>
      <footer className="public-footer">
        <div className="page-width flex flex-wrap items-center justify-between gap-6">
          <Brand />
          <p className="text-xs text-muted-foreground">
            © {new Date().getUTCFullYear()} Campus to Corporate. All rights reserved.
          </p>
          <div className="flex gap-5 text-xs text-muted-foreground">
            <Link to="/about">About C2C</Link>
            <Link to="/how-it-works">How it works</Link>
            <Link to="/admin">Admin workspace</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
