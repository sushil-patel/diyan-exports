"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight, Wheat } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsOpen(false);
      }
    };

    const handlePopState = () => {
      setIsOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("resize", handleResize);
    window.addEventListener("popstate", handlePopState);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("popstate", handlePopState);
    };
  }, [isOpen]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Our Products", href: "/products" },
    { name: "Quality Policy", href: "/quality" },
    { name: "Enquiry Form", href: "/enquiry" },
    { name: "Contact Us", href: "/contact" },
  ];

  const isActive = (path: string) =>
    path === "/"
      ? pathname === "/"
      : pathname === path || pathname.startsWith(`${path}/`);

  return (
    <nav
      ref={navRef}
      className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-brand-sand dark:border-brand-sand/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo and Brand Name */}
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className="flex items-center space-x-2 group"
          >
            <div className="bg-brand-green p-2 rounded-lg text-brand-gold group-hover:scale-105 transition-transform">
              <Wheat className="h-6 w-6" />
            </div>
            <span className="font-sans text-xl font-bold tracking-tight text-brand-earth dark:text-white">
              DIYAN <span className="text-brand-green dark:text-brand-gold">EXPORTS</span>
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`font-medium text-sm transition-colors hover:text-brand-accent ${
                  isActive(link.href)
                    ? "text-brand-accent font-semibold"
                    : "text-foreground/75"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/enquiry"
              className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-brand-green text-white font-medium text-sm hover:bg-brand-earth transition-colors group"
            >
              Get a Quote
              <ArrowRight className="ml-1.5 h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              className="p-2 rounded-lg text-foreground hover:bg-brand-sand dark:hover:bg-white/10 active:bg-brand-sand dark:active:bg-white/15 transition-colors"
              aria-label="Toggle Menu"
              aria-expanded={isOpen}
              aria-controls="mobile-nav-drawer"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden border-t border-brand-sand dark:border-brand-sand/10 bg-background max-h-[calc(100vh-5rem)] overflow-y-auto"
        >
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-3 rounded-lg text-base font-medium ${
                  isActive(link.href)
                    ? "bg-brand-sand dark:bg-brand-earth text-brand-accent font-semibold"
                    : "text-foreground/75 hover:bg-brand-sand dark:hover:bg-brand-earth hover:text-brand-accent"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 px-3">
              <Link
                href="/enquiry"
                onClick={() => setIsOpen(false)}
                className="w-full inline-flex items-center justify-center px-4 py-3 rounded-lg bg-brand-green text-white font-medium text-base hover:bg-brand-earth transition-colors"
              >
                Get a Quote
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
