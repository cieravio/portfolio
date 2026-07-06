"use client";

import { useState } from "react";
import Image from "next/image";

export function Projects() {
	const [selectedProject, setSelectedProject] = useState<number | null>(null);

	const projects = [
		{
			title: "Jajjan",
			description:
				"A bootcamp project. Integrating between android application and machine learning using TFLite.",
			tags: ["Flutter", "Firebase", "OCR", "Speech-to-Text", "Gemini API"],
			logo: "/projects/jajjan_preview.png",
			screenshot: "/projects/jajjan_screenshot.png",
		},
		{
			title: "Cyan",
			description:
				"Building integration with external APIs such as Odoo, Meta, Midtrans. Not allowed to share overview of the project.",
			tags: ["Flutter", "NestJS", "REST API", "Firebase", "Google Workspace"],
			logo: "/projects/cyan_app_preview.png",
			screenshot: "/projects/cyan_app_ui.png",
		},
		{
			title: "Destinatik",
			description:
				"Bootcamp final project. Utilizing android application with machine learning and cloud computing.",
			tags: ["NodeJS", "Google Cloud Platform", "Python"],
			logo: "/projects/destinatik_preview.png",
			screenshot: "/projects/destinatik_ui.png",
		},
		{
			title: "NextQ",
			description:
				"Another bootcamp final project. Building a personalized quiz android app to enhance user experience.",
			tags: ["Flutter", "Dart", "Firebase"],
			logo: "/projects/nextq_preview.png",
			screenshot: "/projects/nextq_ui.png",
		},
	];

	return (
		<section
			id="projects"
			className="border-b border-border px-4 py-24 sm:px-6 lg:px-8"
		>
			<div className="mx-auto max-w-6xl">
				<h2 className="mb-12 text-3xl font-bold text-foreground sm:text-4xl">
					Projects
				</h2>

				<div className="grid gap-8 md:grid-cols-2">
					{projects.map((project, index) => (
						<div
							key={index}
							onClick={() => setSelectedProject(index)}
							role="button"
							tabIndex={0}
							onKeyDown={(e) => e.key === "Enter" && setSelectedProject(index)}
							className="group cursor-pointer overflow-hidden rounded-xl border border-border bg-secondary transition-all hover:border-primary hover:shadow-lg"
						>
							<div className="relative h-48 w-full overflow-hidden bg-muted">
								<Image
									src={project.logo}
									alt={`${project.title} preview`}
									fill
									className="object-cover transition-transform duration-300 group-hover:scale-105"
								/>
							</div>

							<div className="space-y-4 p-8">
								<div className="space-y-3">
									<h3 className="text-xl font-semibold text-foreground transition-colors group-hover:text-primary">
										{project.title}
									</h3>
									<p className="text-foreground/70 leading-relaxed">
										{project.description}
									</p>
								</div>

								<div className="flex flex-wrap gap-2">
									{project.tags.map((tag) => (
										<span
											key={tag}
											className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary"
										>
											{tag}
										</span>
									))}
								</div>

								<div className="pt-2 text-sm font-semibold text-primary transition-transform group-hover:translate-x-1">
									See Details →
								</div>
							</div>
						</div>
					))}
				</div>
			</div>

			{selectedProject !== null && (
				<div
					className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
					onClick={() => setSelectedProject(null)}
				>
					<div
						className="max-w-2xl w-full rounded-xl border border-border bg-secondary p-6"
						onClick={(e) => e.stopPropagation()}
					>
						<div className="relative mb-4 h-64 w-full overflow-hidden rounded-lg bg-muted">
							<Image
								src={projects[selectedProject].screenshot}
								alt={`${projects[selectedProject].title} screenshot`}
								fill
								className="object-cover"
							/>
						</div>
						<h3 className="mb-2 text-xl font-semibold text-foreground">
							{projects[selectedProject].title}
						</h3>
						<p className="mb-4 text-foreground/70 leading-relaxed">
							{projects[selectedProject].description}
						</p>
						<div className="flex flex-wrap gap-2">
							{projects[selectedProject].tags.map((tag) => (
								<span
									key={tag}
									className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary"
								>
									{tag}
								</span>
							))}
						</div>
						<button
							onClick={() => setSelectedProject(null)}
							className="mt-6 text-sm font-semibold text-primary"
						>
							Close
						</button>
					</div>
				</div>
			)}
		</section>
	);
}

// export function Projects() {
//   const projects = [
//     {
//       title: "Food Recognizer App",
//       description: "A bootcamp project. Integrating between android application and machine learning using TFLite.",
//       tags: ["Flutter", "Dart", "Firebase", "TFLite"],
//       link: "https://github.com/cieravio/food-recognizer-app.git",
//     },
//     {
//       title: "Destinatik App",
//       description: "Bootcamp final project. Utilizing android application with machine learning and cloud computing.",
//       tags: ["NodeJS", "Google Cloud Platform", "Python"],
//       link: "https://github.com/destinatik-team/destinatik.git",
//     },
//     {
//       title: "NextQ App",
//       description: "Another bootcamp final project. Building a personalized quiz android app to enhance user experience.",
//       tags: ["Flutter", "Dart", "Firebase"],
//       link: "https://github.com/cieravio/nextq-app.git",
//     },
//     {
//       title: "Internship and Freelance",
//       description: "Building integration with external APIs such as Odoo, Meta, Midtrans. Not allowed to share overview of the project.",
//       tags: ["Express", "NextJS", "REST API", "Odoo", "WABA", "Midtrans"],
//       link: "#",
//     },
//   ];

//   return (
//     <section id="projects" className="border-b border-border px-4 py-24 sm:px-6 lg:px-8">
//       <div className="mx-auto max-w-6xl">
//         <h2 className="mb-12 text-3xl font-bold text-foreground sm:text-4xl">Projects</h2>

//         <div className="grid gap-8 md:grid-cols-2">
//           {projects.map((project, index) => (
//             <a key={index} href={project.link} className="group space-y-4 rounded-xl border border-border bg-secondary p-8 transition-all hover:border-primary hover:shadow-lg">
//               <div className="space-y-3">
//                 <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">{project.title}</h3>
//                 <p className="text-foreground/70 leading-relaxed">{project.description}</p>
//               </div>

//               <div className="flex flex-wrap gap-2">
//                 {project.tags.map((tag) => (
//                   <span key={tag} className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
//                     {tag}
//                   </span>
//                 ))}
//               </div>

//               <div className="pt-2 text-sm font-semibold text-primary group-hover:translate-x-1 transition-transform">See Details →</div>
//             </a>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
