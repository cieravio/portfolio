"use client";

import { Mail, Linkedin, Github } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="border-b border-border px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-12 text-3xl font-bold text-foreground sm:text-4xl">Contact Me</h2>

        <div className="grid gap-12 md:grid-cols-2">
          {/* Contact Form */}
          <form action="https://formspree.io/f/xblqjobb" method="POST" className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="name" className="block text-sm font-medium text-foreground">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Your Name"
                className="w-full rounded-lg border border-border bg-secondary px-4 py-3 text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-medium text-foreground">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="email@example.com"
                className="w-full rounded-lg border border-border bg-secondary px-4 py-3 text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="block text-sm font-medium text-foreground">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                placeholder="Write your message here..."
                rows={5}
                className="w-full rounded-lg border border-border bg-secondary px-4 py-3 text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>

            <button type="submit" className="w-full rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
              Send Message
            </button>
          </form>

          {/* Contact Information */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-foreground">Let's Connect</h3>
            </div>

            <div className="space-y-4">
              <a href="mailto:cieraviolina@gmail.com" className="flex items-center gap-4 rounded-lg border border-border bg-secondary p-4 transition-colors hover:bg-border">
                <Mail className="h-6 w-6 flex-shrink-0 text-primary" />
                <div>
                  <p className="text-sm font-medium text-foreground/60">Email</p>
                  <p className="font-semibold text-foreground">cieraviolina@gmail.com</p>
                </div>
              </a>
            </div>

            <div className="space-y-3">
              <div className="flex gap-3">
                <a href="https://github.com/cieravio" className="flex h-10 w-10 items-center justify-center rounded-lg border border-border transition-colors hover:bg-primary hover:text-primary-foreground" aria-label="GitHub">
                  <Github className="h-5 w-5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/cieraviolina"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-border transition-colors hover:bg-primary hover:text-primary-foreground"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
