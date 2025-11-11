export function Hero() {
  return (
    <section className="border-b border-border px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="space-y-6">
          <div className="space-y-4">
            <h1 className="text-4xl font-bold text-foreground sm:text-5xl lg:text-6xl">Software Engineer</h1>
            <p className="max-w-2xl text-lg text-foreground/60 sm:text-xl">Build reliable and scalable applications. With experience in both back-end and front-end development, focus on creating efficient and maintainable solutions.</p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row">
            <a href="#projects" className="inline-flex items-center justify-center rounded-lg bg-primary px-8 py-3 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
              Check Out Projects
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
