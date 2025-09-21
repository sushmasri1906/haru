"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useCycle } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { useEffect, useState } from "react";

const ROLES = [
	"Full-Stack Developer",
	"React / Next.js Specialist",
	"AI-Powered Solutions",
];

export default function Hero() {
	return (
		<section className="relative overflow-hidden">
			{/* Background */}
			<BackgroundFX />

			<div className="relative mx-auto max-w-7xl px-6 pt-28 pb-16 lg:pt-36">
				<div className="grid items-center gap-10 lg:grid-cols-2">
					{/* Left: Text */}
					<div className="order-2 lg:order-1">
						<motion.p
							initial={{ y: 10, opacity: 0 }}
							animate={{ y: 0, opacity: 1 }}
							transition={{ delay: 0.05, duration: 0.4 }}
							className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[12px] text-gray-300">
							Available for freelance & product collabs
							<span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
						</motion.p>

						<motion.h1
							initial={{ y: 14, opacity: 0 }}
							animate={{ y: 0, opacity: 1 }}
							transition={{ delay: 0.1, duration: 0.5 }}
							className="text-balance text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
							Hi, I’m{" "}
							<span className="bg-gradient-to-r from-indigo-400 via-sky-400 to-cyan-300 bg-clip-text text-transparent">
								Harunath Eskuri
							</span>
							.
							<br className="hidden sm:block" />I build modern, scalable web
							apps.
						</motion.h1>

						<motion.div
							initial={{ y: 14, opacity: 0 }}
							animate={{ y: 0, opacity: 1 }}
							transition={{ delay: 0.18, duration: 0.5 }}
							className="mt-3 h-8 text-lg text-gray-300 sm:text-xl"
							aria-live="polite">
							<RotatingWords words={ROLES} />
						</motion.div>

						<motion.p
							initial={{ y: 14, opacity: 0 }}
							animate={{ y: 0, opacity: 1 }}
							transition={{ delay: 0.24, duration: 0.5 }}
							className="mt-5 max-w-xl text-pretty text-[15px] leading-relaxed text-gray-300/90">
							A passionate developer focused on{" "}
							<span className="text-gray-100">Next.js, React, Node.js</span>,
							and <span className="text-gray-100">Python/FastAPI</span>—with
							production experience in{" "}
							<span className="text-gray-100">Prisma + PostgreSQL</span>, secure
							auth, and clean UI. I ship AI-assisted, performant products that
							move the needle.
						</motion.p>

						{/* CTAs */}
						<motion.div
							initial={{ y: 14, opacity: 0 }}
							animate={{ y: 0, opacity: 1 }}
							transition={{ delay: 0.3, duration: 0.5 }}
							className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
							<Link
								href="#projects"
								className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white hover:opacity-95 active:opacity-90">
								Explore Projects
								<ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
							</Link>

							<div className="flex items-center gap-2">
								<IconLink href="mailto:harunath04@gmail.com" label="Email">
									<Mail className="size-4" />
									<span className="sr-only">Email</span>
								</IconLink>
								<IconLink href="https://github.com/harunath" label="GitHub">
									<Github className="size-4" />
									<span className="sr-only">GitHub</span>
								</IconLink>
								<IconLink
									href="https://linkedin.com/in/harunath"
									label="LinkedIn">
									<Linkedin className="size-4" />
									<span className="sr-only">LinkedIn</span>
								</IconLink>

								<Link
									href="https://docs.google.com/document/d/16vr0b0Kj_kOtNJnG53ZC9rh1idispizkKdHJNHyB2dk/edit?usp=sharing"
									target="_blank"
									rel="noopener noreferrer"
									className="ml-1 inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10">
									Resume
								</Link>
							</div>
						</motion.div>

						{/* Stats */}
						<motion.div
							initial={{ y: 14, opacity: 0 }}
							animate={{ y: 0, opacity: 1 }}
							transition={{ delay: 0.36, duration: 0.5 }}
							className="mt-8 grid w-full max-w-xl grid-cols-3 gap-3">
							<Stat label="Projects" value="25+" />
							<Stat label="Tech stack" value="Next.js • Prisma • PG" />
							<Stat label="Focus" value="AI • DX • Perf" />
						</motion.div>
					</div>

					{/* Right: Avatar / Visual */}
					<motion.div
						initial={{ opacity: 0, y: 12 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: 0.22, duration: 0.6 }}
						className="order-1 flex items-center justify-center lg:order-2">
						<div className="relative">
							{/* glow ring */}
							<motion.span
								aria-hidden
								className="pointer-events-none absolute -inset-4 rounded-full blur-2xl"
								initial={{ opacity: 0.35, scale: 0.95 }}
								animate={{ opacity: 0.6, scale: 1 }}
								transition={{
									repeat: Infinity,
									repeatType: "mirror",
									duration: 3.5,
									ease: "easeInOut",
								}}
								style={{
									background:
										"radial-gradient(60% 60% at 50% 50%, rgba(99,102,241,0.25), transparent 70%), radial-gradient(60% 60% at 50% 50%, rgba(34,211,238,0.25), transparent 70%)",
								}}
							/>

							<div className="relative rounded-3xl border border-white/10 bg-white/5 p-2 backdrop-blur-xl">
								<div className="rounded-2xl bg-[#0c0f1a] p-1">
									<Image
										src="https://res.cloudinary.com/degrggosz/image/upload/v1739790836/profile_de5op1.png"
										alt="Harunath"
										width={360}
										height={360}
										className="h-56 w-56 rounded-2xl object-cover sm:h-64 sm:w-64 lg:h-72 lg:w-72"
										priority
									/>
								</div>
							</div>

							{/* floating badge */}
							<motion.div
								initial={{ y: -6, opacity: 0 }}
								animate={{ y: 0, opacity: 1 }}
								transition={{ delay: 0.5, duration: 0.5 }}
								className="absolute -bottom-4 left-1/2 w-max -translate-x-1/2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[12px] text-gray-200 backdrop-blur-md">
								Next.js • Prisma • PostgreSQL • AI
							</motion.div>
						</div>
					</motion.div>
				</div>
			</div>

			{/* Scroll cue */}
			<motion.div
				initial={{ opacity: 0 }}
				animate={{ opacity: 0.7 }}
				transition={{ delay: 1.2, duration: 0.6 }}
				className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[12px] text-gray-400 sm:flex">
				Scroll
				<span className="inline-block h-3 w-px bg-gray-600" />
				<span className="inline-block h-2 w-2 animate-bounce rounded-full bg-cyan-400/70" />
			</motion.div>
		</section>
	);
}

/* ——— Subcomponents ——— */

function IconLink({
	href,
	label,
	children,
}: {
	href: string;
	label: string;
	children: React.ReactNode;
}) {
	return (
		<Link
			href={href}
			aria-label={label}
			target={href.startsWith("http") ? "_blank" : undefined}
			rel={href.startsWith("http") ? "noreferrer" : undefined}
			className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-gray-100 hover:bg-white/10">
			{children}
		</Link>
	);
}

function Stat({ label, value }: { label: string; value: string }) {
	return (
		<div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
			<div className="text-[11px] uppercase tracking-wide text-gray-400">
				{label}
			</div>
			<div className="mt-0.5 text-sm font-semibold text-white">{value}</div>
		</div>
	);
}

function RotatingWords({ words }: { words: string[] }) {
	const [index, setIndex] = useState(0);
	const [direction, cycleDirection] = useCycle(1, -1);

	useEffect(() => {
		const id = setInterval(() => {
			setIndex((i) => (i + 1) % words.length);
			cycleDirection();
		}, 2200);
		return () => clearInterval(id);
	}, [words.length, cycleDirection]);

	return (
		<div className="relative inline-block min-w-[260px]">
			<AnimatePresence mode="popLayout" initial={false} custom={direction}>
				<motion.span
					key={index}
					custom={direction}
					initial={{ y: direction > 0 ? 16 : -16, opacity: 0 }}
					animate={{ y: 0, opacity: 1 }}
					exit={{ y: direction > 0 ? -16 : 16, opacity: 0 }}
					transition={{ duration: 0.35, ease: "easeOut" }}
					className="bg-gradient-to-r from-indigo-300 via-sky-300 to-cyan-200 bg-clip-text text-transparent">
					{words[index]}
				</motion.span>
			</AnimatePresence>
			<span className="ml-1 text-gray-500">|</span>
		</div>
	);
}

function BackgroundFX() {
	return (
		<div className="pointer-events-none absolute inset-0 -z-10">
			{/* deep base */}
			<div className="absolute inset-0 bg-[#0b0b12]" />

			{/* radial glow */}
			<div className="absolute left-1/2 top-0 h-[60vh] w-[120vw] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(99,102,241,0.18),transparent_65%)]" />
			<div className="absolute left-1/3 top-10 h-[50vh] w-[80vw] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(34,211,238,0.14),transparent_65%)]" />

			{/* subtle grid using SVG pattern */}
			<div
				className="absolute inset-0 opacity-[0.15]"
				style={{
					backgroundImage:
						"url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'><path d='M24 0H0v1h24V0zM0 0v24h1V0H0z' fill='white' opacity='0.35'/></svg>\")",
				}}
			/>

			{/* bottom vignette */}
			<div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0b0b12] to-transparent" />
		</div>
	);
}
