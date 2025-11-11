import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-secondary px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 md:grid-cols-3 mb-8">
          <div className="space-y-2">
            <p className="text-sm font-medium text-foreground">Quicklinks</p>
            <div className="space-y-2 text-sm text-foreground/70">
              <Link href="#about" className="block hover:text-foreground transition-colors">
                About
              </Link>
              <Link href="#projects" className="block hover:text-foreground transition-colors">
                Projects
              </Link>
              <Link href="#contact" className="block hover:text-foreground transition-colors">
                Contact
              </Link>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium text-foreground">Resources</p>
            <div className="space-y-2 text-sm text-foreground/70">
              <a href="https://drive.google.com/file/d/1JEhr0BFIjP_iOwpOI6Q4WagagpAO_Mck/view?usp=sharing" className="block hover:text-foreground transition-colors">
                Resume
              </a>
              <a href="#" className="block hover:text-foreground transition-colors">
                Portofolio
              </a>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium text-foreground">Follow</p>
            <div className="space-y-2 text-sm text-foreground/70">
              <a href="https://github.com/cieravio" className="block hover:text-foreground transition-colors">
                GitHub
              </a>
              <a href="www.linkedin.com/in/cieraviolina" className="block hover:text-foreground transition-colors">
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8">
          <p className="text-center text-sm text-foreground/60">© 2025 Violina Selma. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
