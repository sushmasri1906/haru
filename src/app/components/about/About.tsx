"use client";

import { motion, cubicBezier } from "framer-motion";
import Link from "next/link";
import {
	Briefcase,
	GraduationCap,
	MapPin,
	Sparkles,
	ArrowRight,
} from "lucide-react";
import Skills from "@/app/components/home/Skills";
interface SkillsProps {
	colorful?: boolean; // optional prop
}

// =====================
// Motion helper
// =====================
const fadeUp = (d = 0) => ({
	initial: { opacity: 0, y: 24 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true, amount: 0.25 },
	transition: { duration: 0.6, delay: d, ease: cubicBezier(0.42, 0, 0.58, 1) },
});

export default function About() {
	return (
		<section id="about" className="relative overflow-hidden">
			<BackgroundFX />

			<div className="relative mx-auto max-w-7xl px-6 py-20 sm:py-24">
				{/* Title */}
				<motion.div
					{...fadeUp(0.05)}
					className="mx-auto mb-10 max-w-3xl text-center">
					<h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
						About{" "}
						<span className="bg-gradient-to-r from-indigo-400 via-sky-400 to-cyan-300 bg-clip-text text-transparent">
							Me
						</span>
					</h2>
					<p className="mt-4 text-balance text-gray-300">
						I’m a full-stack developer crafting{" "}
						<span className="text-gray-100">modern, scalable</span> web apps
						with <span className="text-gray-100">Next.js, React, Node.js</span>,
						and <span className="text-gray-100">Python/FastAPI</span>. I love
						shipping clean UI, secure auth, and performant backends powered by{" "}
						<span className="text-gray-100">Prisma + PostgreSQL</span>.
					</p>
				</motion.div>

				{/* Content */}
				<div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
					{/* Left column */}
					<div className="space-y-6">
						<motion.div
							{...fadeUp(0.1)}
							className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl hover:bg-white/10 transition">
							<p className="text-[15px] leading-relaxed text-gray-300">
								I graduated in{" "}
								<strong className="text-white">Computer Science</strong> from{" "}
								<strong className="text-white">
									Sreenidhi Institute of Science & Technology
								</strong>
								, where I built a strong foundation in{" "}
								<span className="text-white">
									data structures, system design,
								</span>{" "}
								and <span className="text-white">problem-solving</span>.
							</p>
							<p className="mt-4 text-[15px] leading-relaxed text-gray-300">
								Since then, I’ve delivered products from{" "}
								<span className="text-white">UPI-style payments</span> to{" "}
								<span className="text-white">AI-assisted platforms</span> —
								balancing delightful UX (Tailwind, Framer Motion) with robust
								backends (Next.js API routes / Express / FastAPI) and{" "}
								<span className="text-white">Prisma + PostgreSQL</span> data
								layers.
							</p>
							<p className="mt-4 text-[15px] leading-relaxed text-gray-300">
								I’m obsessed with turning complex ideas into{" "}
								<span className="text-white">elegant, measurable impact</span> —
								clean code, strong architecture, and shipping fast without
								breaking trust.
							</p>
						</motion.div>

						{/* Milestone Timeline */}
						<motion.ul {...fadeUp(0.16)} className="grid gap-3 sm:grid-cols-3">
							<TimelineItem
								icon={<GraduationCap className="size-4 text-indigo-400" />}
								title="B.Tech • CS"
								sub="SNIST (2018–2022)"
							/>
							<TimelineItem
								icon={<Briefcase className="size-4 text-cyan-400" />}
								title="Software Dev"
								sub="Aimlabs (2022–2023)"
							/>
							<TimelineItem
								icon={<Sparkles className="size-4 text-pink-400" />}
								title="Full-Stack • Freelance"
								sub="HSDev (2023–Now)"
							/>
						</motion.ul>

						{/* CTA row */}
						<motion.div
							{...fadeUp(0.22)}
							className="flex flex-wrap items-center gap-3">
							<Link
								href="#projects"
								className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-500 px-4 py-2.5 text-sm font-semibold text-white hover:opacity-95 active:opacity-90 transition">
								View Projects{" "}
								<ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
							</Link>
							<Link
								href="mailto:harunath04@gmail.com"
								className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition">
								Let’s Collaborate
							</Link>
						</motion.div>
					</div>

					{/* Right column */}
					<div className="space-y-6">
						<motion.div
							{...fadeUp(0.12)}
							className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl hover:bg-white/10 transition">
							<h3 className="text-lg font-semibold text-white">Quick Facts</h3>
							<ul className="mt-4 space-y-3 text-sm text-gray-300">
								<Fact
									icon={<MapPin className="size-4 text-cyan-400" />}
									text="Based in Hyderabad, India"
								/>
								<Fact
									icon={<Briefcase className="size-4 text-indigo-400" />}
									text="Freelance & Product Builds"
								/>
								<Fact
									icon={<Sparkles className="size-4 text-pink-400" />}
									text="AI-powered features & automations"
								/>
							</ul>

							{/* Stats */}
							<div className="mt-5 grid grid-cols-3 gap-3">
								<Stat value="25+" label="Projects" />
								<Stat value="3+" label="Years" />
								<Stat value="~30%" label="Perf Gain" />
							</div>
						</motion.div>

						{/* Tech focus panel */}
						<motion.div
							{...fadeUp(0.18)}
							className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl hover:bg-white/10 transition">
							<h4 className="text-sm font-semibold text-white">
								Current Focus
							</h4>
							<div className="mt-3 flex flex-wrap gap-2 text-[12px]">
								{[
									"Next.js 15",
									"React Server Components",
									"Prisma • PostgreSQL",
									"Auth • NextAuth",
									"FastAPI",
									"AI / LLM Integrations",
								].map((t, idx) => {
									const colors = [
										"bg-indigo-500 text-white",
										"bg-cyan-500 text-white",
										"bg-green-500 text-white",
										"bg-pink-500 text-white",
										"bg-yellow-500 text-black",
										"bg-purple-500 text-white",
									];
									const colorClass = colors[idx % colors.length];
									return (
										<span
											key={t}
											className={`rounded-full px-3 py-1 ${colorClass} font-medium transition-transform hover:scale-105`}>
											{t}
										</span>
									);
								})}
							</div>
						</motion.div>
					</div>
				</div>

				{/* Skills section */}
				<motion.div {...fadeUp(0.24)} className="mt-12">
					<Skills colorful /> {/* Pass prop to Skills for colorful mode */}
				</motion.div>
			</div>
		</section>
	);
}

/* ---------- Small pieces ---------- */
function TimelineItem({
	icon,
	title,
	sub,
}: {
	icon: React.ReactNode;
	title: string;
	sub: string;
}) {
	return (
		<li className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-xl hover:bg-white/10 transition">
			<div className="flex items-center gap-2 text-[13px] text-gray-200">
				<span className="inline-grid size-6 place-items-center rounded-lg bg-white/5">
					{icon}
				</span>
				<span className="font-medium">{title}</span>
			</div>
			<div className="mt-1 pl-8 text-[12px] text-gray-400">{sub}</div>
		</li>
	);
}

function Fact({ icon, text }: { icon: React.ReactNode; text: string }) {
	return (
		<li className="flex items-center gap-2">
			<span className="inline-grid size-7 place-items-center rounded-lg border border-white/10 bg-white/5">
				{icon}
			</span>
			<span>{text}</span>
		</li>
	);
}

function Stat({ value, label }: { value: string; label: string }) {
	return (
		<div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-center hover:bg-white/10 transition">
			<div className="text-lg font-bold text-white">{value}</div>
			<div className="text-[11px] uppercase tracking-wide text-gray-400">
				{label}
			</div>
		</div>
	);
}

/* ---------- Background FX ---------- */
function BackgroundFX() {
	return (
		<div className="pointer-events-none absolute inset-0 -z-10">
			<div className="absolute inset-0 bg-[#0b0b12]" />
			<div className="absolute left-1/2 top-[-120px] h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(99,102,241,0.18),transparent_65%)]" />
			<div className="absolute left-[15%] top-10 h-[260px] w-[480px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(34,211,238,0.14),transparent_65%)]" />
			<div
				className="absolute inset-0 opacity-[0.12]"
				style={{
					backgroundImage:
						"url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24'><path d='M24 0H0v1h24V0zM0 0v24h1V0H0z' fill='white' opacity='0.35'/></svg>\")",
				}}
			/>
			<div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0b0b12] to-transparent" />
		</div>
	);
}
