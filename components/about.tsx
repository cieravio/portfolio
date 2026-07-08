// import violinaPhoto from "../assets/image.jpg";

export function About() {
	return (
		<section
			id="about"
			className="border-b border-border px-4 py-24 sm:px-6 lg:px-8"
		>
			<div className="mx-auto max-w-6xl">
				<h2 className="mb-12 text-3xl font-bold text-foreground sm:text-4xl">
					About Me
				</h2>

				<div className="grid gap-12 md:grid-cols-2 lg:gap-16">
					<div className="space-y-6">
						<p className="text-lg text-foreground/70 leading-relaxed">
							I'm a final year Informatics student deeply passionate about
							building robust and scalable system as digital solution. With over
							a year of hands-on experience through freelancing and an
							internship, I specialize in Fullstack Application Development,
							Cloud Computing, and Quality Assurance.
						</p>
						<p className="text-lg text-foreground/70 leading-relaxed">
							My expertise includes modern tools like GitHub, Postman, and
							Google Cloud Platform (GCP), consistently delivering high-quality,
							reliable cloud-based applications and robust API integrations.
						</p>
						<p className="text-lg text-foreground/70 leading-relaxed">
							I am driven by a strong work ethic, obsession with the field,
							excellent problem-solving and critical thinking skills, and a
							commitment to best practices in every project.
						</p>
					</div>

					<div className="flex items-center justify-center">
						<img
							src="/assets/image.jpeg" // Path relatif ke folder public
							alt="Violina - Software Engineer"
							className="h-80 w-80 rounded-2xl object-cover shadow-xl" // Tambahkan styling Anda
						/>
					</div>
				</div>
			</div>
		</section>
	);
}
