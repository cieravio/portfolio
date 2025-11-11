export function Skills() {
  const skillCategories = [
    {
      category: "Frontend",
      skills: ["Flutter", "React", "TypeScript"],
    },
    {
      category: "Backend",
      skills: ["Node.js", "Express", "PostgreSQL", "MongoDB", "REST APIs"],
    },
    {
      category: "Tools & DevOps",
      skills: ["Git", "Docker", "Google Cloud Platform"],
    },
  ];

  return (
    <section id="skills" className="border-b border-border px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-12 text-3xl font-bold text-foreground sm:text-4xl">Skills</h2>

        <div className="grid gap-8 md:grid-cols-3">
          {skillCategories.map((category) => (
            <div key={category.category} className="space-y-6 rounded-xl border border-border bg-secondary p-8">
              <h3 className="text-xl font-semibold text-foreground">{category.category}</h3>
              <ul className="space-y-3">
                {category.skills.map((skill) => (
                  <li key={skill} className="flex items-center gap-3 text-foreground/70">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
