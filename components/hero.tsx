import { Allura } from "next/font/google";

const allura = Allura({
	subsets: ["latin"],
	weight: ["400"],
});

export function Hero() {
	return (
		<section className="relative flex h-[calc(100dvh-5rem)] items-center border-b border-border px-4 sm:px-6 lg:px-8">
			<div className="mx-auto max-w-6xl">
				<div className="flex flex-col items-center space-y-6 text-center">
					<div className="space-y-4">
						<h1
							className={`${allura.className} text-5xl text-foreground sm:text-6xl lg:text-7xl`}
						>
							Ciera Violina Selma Deidre
						</h1>
						<p className="mx-auto max-w-2xl text-lg text-foreground/60 sm:text-xl">
							I build systems that solve real problems while staying reliable,
							useful, and built with quality and long-term maintainability
						</p>
					</div>

					<div className="flex flex-col gap-4 sm:flex-row">
						<a
							href="#projects"
							className="inline-flex items-center justify-center rounded-lg bg-primary px-8 py-3 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
						>
							Check Out Projects
						</a>
					</div>
				</div>
			</div>

			<a
				href="#about"
				aria-label="Scroll to about section"
				className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce text-foreground/40 transition-colors hover:text-foreground/70 sm:bottom-10"
			>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="24"
					height="24"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					strokeWidth="2"
					strokeLinecap="round"
					strokeLinejoin="round"
				>
					<path d="M12 5v14" />
					<path d="m19 12-7 7-7-7" />
				</svg>
			</a>
		</section>
	);
}
