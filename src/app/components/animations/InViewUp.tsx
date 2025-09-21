"use client";
import React, { JSX, ReactNode, useEffect, useRef } from "react";
import { motion, useAnimation, useInView, Variants } from "framer-motion";

type InViewUpProps = {
	children: ReactNode;
	/** Distance to move in px on enter (vertical). Default 12 */
	y?: number;
	/** Horizontal offset in px. Default 0 */
	x?: number;
	/** Initial scale. Default 0.98 */
	scaleFrom?: number;
	/** Initial opacity. Default 0 */
	opacityFrom?: number;
	/** Animation duration in seconds. Default 0.45 */
	duration?: number;
	/** Delay in seconds. Default 0 */
	delay?: number;
	/** Viewport amount for triggering: 0..1 or 'some'/'all'. Default 0.25 */
	amount?: number | "some" | "all";
	/** Trigger only once. Default true */
	once?: boolean;
	/** Optional wrapper element (e.g., 'div', 'li', 'section'). Default 'div' */
	as?: keyof JSX.IntrinsicElements;
	/** Extra classes for the wrapper */
	className?: string;
};

export default function InViewUp({
	children,
	y = 12,
	x = 0,
	scaleFrom = 0.98,
	opacityFrom = 0,
	duration = 0.45,
	delay = 0,
	amount = 0.25,
	once = true,
	as: Tag = "div",
	className = "",
}: InViewUpProps) {
	const ref = useRef<HTMLDivElement | null>(null);
	const controls = useAnimation();

	const inView = useInView(ref, {
		once,
		amount, // how much of the element must be in view
		margin: "0px 0px -10% 0px", // start a bit earlier
	});

	// Reduced-motion: if user prefers reduced motion, framer will soften transitions automatically.
	useEffect(() => {
		if (inView) controls.start("animate");
	}, [inView, controls]);

	const variants: Variants = {
		initial: {
			y,
			x,
			opacity: opacityFrom,
			scale: scaleFrom,
			filter: "blur(0.2px)", // tiny to make entrance feel crisp without shifting layout
		},
		animate: {
			y: 0,
			x: 0,
			opacity: 1,
			scale: 1,
			filter: "blur(0px)",
			transition: {
				duration,
				delay,
				ease: [0.22, 1, 0.36, 1], // power easing
			},
		},
	};

	return (
		<motion.div
			ref={ref}
			initial="initial"
			animate={controls}
			variants={variants}
			className={className}>
			<Tag className="h-full w-full">{children}</Tag>
		</motion.div>
	);
}
