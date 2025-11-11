"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <nav className="mx-auto max-w-6xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link href="#" className="text-2xl font-bold text-foreground">
            Violina Selma
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm font-medium text-foreground/70 transition-colors hover:text-foreground">
                {item.label}
              </Link>
            ))}
            <Link href="#contact" className="rounded-lg bg-primary px-6 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
              Contact Me
            </Link>
          </div>

          {/* Mobile Navigation Toggle */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden" aria-label="Toggle menu">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="mt-4 flex flex-col gap-4 md:hidden">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm font-medium text-foreground/70 transition-colors hover:text-foreground" onClick={() => setIsOpen(false)}>
                {item.label}
              </Link>
            ))}
            <Link href="#contact" className="rounded-lg bg-primary px-6 py-2 text-center text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
              Contact Me
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
