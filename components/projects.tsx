"use client";

import { useState } from "react";
import Image from "next/image";

export function Projects() {
	const [selectedProject, setSelectedProject] = useState<number | null>(null);

	const projects = [
		{
			title: "Jajjan",
			description:
				"Voice ordering app for food court vendors — customers order by speaking, owners get automatic transaction records without manual note-taking.",
			tags: ["Flutter", "Firebase", "OCR", "Speech-to-Text", "Gemini API"],
			logo: "/projects/jajjan_preview.png",
			screenshot: "/projects/jajjan_ui.png",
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
							className="group cursor-pointer overflow-hidden rounded-xl border border-border bg-secondary transition-all hover:border-primary hover:shadow-lg active:scale-[0.98]"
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
									<p className="line-clamp-2 text-foreground/70 leading-relaxed">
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
					className="fixed inset-0 z-50 flex animate-in items-center justify-center bg-black/70 p-4 fade-in duration-200"
					onClick={() => setSelectedProject(null)}
				>
					<div
						className="relative w-full max-w-2xl animate-in rounded-xl border border-border bg-secondary p-6 fade-in zoom-in-95 duration-200"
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
						<div className="flex justify-end">
							<button
								onClick={() => setSelectedProject(null)}
								className="mt-6 text-sm font-semibold text-primary"
							>
								Close
							</button>
						</div>
					</div>
				</div>
			)}
		</section>
	);
}
