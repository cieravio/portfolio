export function Projects() {
  const projects = [
    {
      title: "Food Recognizer App",
      description: "A bootcamp project. Integrating between android application and machine learning using TFLite.",
      tags: ["Flutter", "Dart", "Firebase", "TFLite"],
      link: "https://github.com/cieravio/food-recognizer-app.git",
    },
    {
      title: "Destinatik App",
      description: "Bootcamp final project. Utilizing android application with machine learning and cloud computing.",
      tags: ["NodeJS", "Google Cloud Platform", "Python"],
      link: "https://github.com/destinatik-team/destinatik.git",
    },
    {
      title: "NextQ App",
      description: "Another bootcamp final project. Building a personalized quiz android app to enhance user experience.",
      tags: ["Flutter", "Dart", "Firebase"],
      link: "https://github.com/cieravio/nextq-app.git",
    },
    {
      title: "Internship and Freelance",
      description: "Building integration with external APIs such as Odoo, Meta, Midtrans. Not allowed to share overview of the project.",
      tags: ["Express", "NextJS", "REST API", "Odoo", "WABA", "Midtrans"],
      link: "#",
    },
  ];

  return (
    <section id="projects" className="border-b border-border px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-12 text-3xl font-bold text-foreground sm:text-4xl">Projects</h2>

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project, index) => (
            <a key={index} href={project.link} className="group space-y-4 rounded-xl border border-border bg-secondary p-8 transition-all hover:border-primary hover:shadow-lg">
              <div className="space-y-3">
                <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-foreground/70 leading-relaxed">{project.description}</p>
              </div>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="pt-2 text-sm font-semibold text-primary group-hover:translate-x-1 transition-transform">See Details →</div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
