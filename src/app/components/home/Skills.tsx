"use client";

import InViewUp from "@/app/components/animations/InViewUp";
import { motion } from "framer-motion";

interface SkillsProps {
	colorful?: boolean; // optional prop
}

export default function Skills({ colorful = true }: SkillsProps) {
	const skills = [
		{
			category: "Programming Languages",
			items: ["JavaScript", "TypeScript", "SQL", "Python"],
		},
		{
			category: "Frontend",
			items: [
				"Next.js",
				"React.js",
				"Vue.js",
				"Zustand",
				"Recoil",
				"Pinia",
				"HTML",
				"CSS",
				"Tailwind CSS",
				"ShadCN / Modern UI",
			],
		},
		{
			category: "Backend",
			items: [
				"Node.js",
				"Express.js",
				"FastAPI",
				"PostgreSQL",
				"SQLAlchemy",
				"Prisma ORM",
				"MongoDB",
				"Zod",
				"Web Sockets",
			],
		},
		{
			category: "Tools & Technologies",
			items: ["NextAuth", "Docker", "Git", "AI API Integration"],
		},
		{
			category: "Other Skills",
			items: [
				"Agile Development",
				"Problem-Solving",
				"Communication",
				"Teamwork",
				"Leadership",
				"Adaptability",
			],
		},
	];

	const colors = [
		"bg-indigo-500 text-white",
		"bg-cyan-500 text-white",
		"bg-green-500 text-white",
		"bg-pink-500 text-white",
		"bg-yellow-500 text-black",
		"bg-purple-500 text-white",
	];

	return (
		<section id="skills" className="relative mt-16">
			<div className="mx-auto max-w-5xl">
				{/* Title */}
				<InViewUp>
					<h2 className="mb-10 text-center text-4xl font-extrabold tracking-tight text-white">
						<span className="bg-gradient-to-r from-indigo-400 via-sky-400 to-cyan-300 bg-clip-text text-transparent">
							Skills & Tech Stack
						</span>
					</h2>
				</InViewUp>

				{/* Categories */}
				<div className="grid gap-6 md:grid-cols-2">
					{skills.map((skill, index) => (
						<InViewUp key={index}>
							<motion.div
								initial={{ opacity: 0, y: 20 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 0.5, delay: index * 0.05 }}
								className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl hover:bg-white/10 transition">
								<h3 className="text-lg font-semibold text-white mb-3">
									{skill.category}
								</h3>
								<ul className="flex flex-wrap gap-2">
									{skill.items.map((item, idx) => {
										const colorClass = colorful
											? colors[idx % colors.length]
											: "border-white/10 bg-white/5 text-gray-200";
										return (
											<motion.li
												key={idx}
												whileHover={{ scale: 1.05 }}
												className={`${colorClass} rounded-lg px-3 py-1.5 text-sm font-medium transition`}>
												{item}
											</motion.li>
										);
									})}
								</ul>
							</motion.div>
						</InViewUp>
					))}
				</div>
			</div>
		</section>
	);
}
