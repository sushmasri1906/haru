"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Menu, X, Github, Linkedin, Mail, Download } from "lucide-react";

const NAV_LINKS = [
	{ name: "Home", href: "/" },
	{ name: "About", href: "#about" },
	{ name: "Experience", href: "#experience" },
	{ name: "Projects", href: "#projects" },
	{ name: "Contact", href: "#contact" },
];

export default function Navbar() {
	const [open, setOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);
	const pathname = usePathname();

	// Force dark background globally
	useEffect(() => {
		document.documentElement.classList.add("dark");
		document.body.classList.add("bg-[#0b0b12]", "text-gray-100");
	}, []);

	// Scroll progress
	const { scrollYProgress } = useScroll();
	const scaleX = useSpring(scrollYProgress, {
		stiffness: 120,
		damping: 20,
		mass: 0.2,
	});

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 8);
		onScroll();
		window.addEventListener("scroll", onScroll);
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	const isActive = (href: string) => {
		if (href === "/") return pathname === "/";
		if (href.startsWith("#"))
			return typeof window !== "undefined" && window.location.hash === href;
		return pathname === href;
	};

	return (
		<>
			{/* Scroll progress line */}
			<motion.div
				style={{ scaleX }}
				className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[60] bg-gradient-to-r from-indigo-500 via-sky-500 to-cyan-400"
			/>

			<TechBackdrop />

			<nav
				className={
					"fixed top-3 left-1/2 -translate-x-1/2 z-[70] w-[min(1100px,94vw)]" +
					" rounded-2xl border px-4 sm:px-6 py-3 backdrop-blur-xl" +
					" bg-black/60 border-white/10" +
					(scrolled
						? " shadow-lg shadow-black/40"
						: " shadow-sm shadow-black/20")
				}>
				<div className="flex items-center justify-between gap-3">
					{/* Brand */}
					<Link href="/" className="group inline-flex items-center gap-2">
						<span className="relative grid place-items-center h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-500/80 to-cyan-400/80 text-white">
							<span className="absolute inset-0 rounded-xl ring-1 ring-white/30" />
							<span className="text-lg font-bold select-none">H</span>
						</span>
						<div className="leading-none">
							<div className="text-[15px] font-semibold tracking-tight text-white">
								Harunath
							</div>
							<div className="text-[11px] text-gray-300/80">
								Full-Stack • AI-Ready
							</div>
						</div>
					</Link>

					{/* Desktop nav */}
					<div className="hidden md:flex items-center gap-1">
						{NAV_LINKS.map((link) => (
							<NavItem
								key={link.name}
								href={link.href}
								active={isActive(link.href)}>
								{link.name}
							</NavItem>
						))}
					</div>

					{/* Right actions */}
					<div className="hidden md:flex items-center gap-2">
						<IconLink href="mailto:harunath04@gmail.com" label="Email">
							<Mail size={18} />
						</IconLink>
						<IconLink href="https://github.com/harunath" label="GitHub">
							<Github size={18} />
						</IconLink>
						<IconLink href="https://linkedin.com/in/harunath" label="LinkedIn">
							<Linkedin size={18} />
						</IconLink>
						<Link
							href="https://drive.google.com/your-resume-link"
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center gap-2 rounded-xl border border-transparent bg-gradient-to-br from-indigo-600 to-cyan-500 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:opacity-95 active:opacity-90 transition">
							<Download size={16} /> Resume
						</Link>
					</div>

					{/* Mobile toggle */}
					<button
						onClick={() => setOpen((v) => !v)}
						className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-gray-100"
						aria-label="Open menu">
						{open ? <X size={22} /> : <Menu size={22} />}
					</button>
				</div>

				{/* Mobile drawer */}
				<AnimatePresence>
					{open && (
						<motion.div
							initial={{ height: 0, opacity: 0 }}
							animate={{ height: "auto", opacity: 1 }}
							exit={{ height: 0, opacity: 0 }}
							transition={{ type: "spring", stiffness: 140, damping: 18 }}
							className="md:hidden overflow-hidden">
							<div className="mt-3 grid gap-2">
								{NAV_LINKS.map((link, i) => (
									<motion.div
										key={link.name}
										initial={{ y: -6, opacity: 0 }}
										animate={{ y: 0, opacity: 1 }}
										transition={{ delay: 0.02 * i }}>
										<Link
											href={link.href}
											onClick={() => setOpen(false)}
											className="block rounded-xl px-3 py-2 text-[15px] font-medium text-gray-100 hover:bg-white/5">
											{link.name}
										</Link>
									</motion.div>
								))}
								<Link
									href="https://drive.google.com/your-resume-link"
									target="_blank"
									rel="noopener noreferrer"
									className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-500 px-3 py-2 text-sm font-semibold text-white">
									<Download size={16} /> Resume
								</Link>
							</div>
						</motion.div>
					)}
				</AnimatePresence>
			</nav>
		</>
	);
}

/* ---------- Subcomponents ---------- */

function NavItem({
	href,
	active,
	children,
}: {
	href: string;
	active?: boolean;
	children: React.ReactNode;
}) {
	return (
		<Link
			href={href}
			className="relative px-3 py-2 text-sm font-medium text-gray-200 group">
			<span
				className={
					active
						? "bg-gradient-to-r from-indigo-400 to-cyan-300 bg-clip-text text-transparent"
						: "text-gray-200"
				}>
				{children}
			</span>
			<span className="pointer-events-none absolute left-3 right-3 -bottom-0.5 h-px bg-gradient-to-r from-transparent via-indigo-400/70 to-transparent opacity-0 scale-x-50 transition-all duration-300 group-hover:opacity-100 group-hover:scale-x-100" />
		</Link>
	);
}

function IconLink({
	href,
	label,
	children,
	className = "",
}: {
	href: string;
	label: string;
	children: React.ReactNode;
	className?: string;
}) {
	return (
		<Link
			href={href}
			aria-label={label}
			target={href.startsWith("http") ? "_blank" : undefined}
			rel={href.startsWith("http") ? "noreferrer" : undefined}
			className={
				"inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-2.5 py-2 text-gray-100 hover:bg-white/10 active:scale-[0.99] transition " +
				className
			}>
			{children}
		</Link>
	);
}

/* ---------- Tech Backdrop (Dark only) ---------- */
function TechBackdrop() {
	const beams = useMemo(
		() => [
			{ rotate: -8, from: "-10%", to: "110%", delay: 0 },
			{ rotate: 12, from: "-20%", to: "120%", delay: 0.2 },
			{ rotate: -2, from: "-15%", to: "115%", delay: 0.4 },
		],
		[]
	);

	return (
		<div className="pointer-events-none fixed top-0 left-0 right-0 z-[40]">
			<div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0b0b12]/90 to-transparent" />

			<div className="relative h-20">
				<svg
					className="absolute inset-0 h-full w-full"
					xmlns="http://www.w3.org/2000/svg">
					<defs>
						<pattern
							id="grid"
							width="24"
							height="24"
							patternUnits="userSpaceOnUse">
							<path
								d="M 24 0 L 0 0 0 24"
								fill="none"
								stroke="currentColor"
								strokeOpacity="0.12"
							/>
						</pattern>
					</defs>
					<rect
						width="100%"
						height="100%"
						fill="url(#grid)"
						className="text-white"
					/>
				</svg>

				<div className="absolute inset-0 overflow-hidden">
					{beams.map((b, i) => (
						<motion.span
							key={i}
							className="absolute left-1/2 h-24 w-[40rem] -translate-x-1/2 rounded-full blur-2xl"
							style={{ rotate: b.rotate }}
							initial={{ y: b.from, opacity: 0 }}
							animate={{ y: b.to, opacity: 0.5 }}
							transition={{
								duration: 6,
								repeat: Infinity,
								delay: b.delay,
								ease: "easeInOut",
							}}>
							<span className="absolute inset-0 block bg-gradient-to-r from-indigo-500/25 via-sky-400/20 to-cyan-300/25" />
						</motion.span>
					))}
				</div>
			</div>
		</div>
	);
}
