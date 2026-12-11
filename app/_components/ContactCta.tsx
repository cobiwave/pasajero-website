"use client";

import { useRef } from "react";
import { clsx } from "clsx";
import {
	motion,
	revealTimeline,
	splitWords,
	useMotion,
} from "@/app/_lib/motion";
import section from "./Section.module.css";
import styles from "./ContactCta.module.css";

export function ContactCta() {
	const containerRef = useRef<HTMLElement>(null);
	const titleRef = useRef<HTMLHeadingElement>(null);
	const ctaRef = useRef<HTMLParagraphElement>(null);

	useMotion(containerRef, {
		full: () => {
			const split = splitWords(titleRef.current);

			revealTimeline(containerRef.current)
				.from(split.words, {
					yPercent: motion.maskOffset,
					stagger: motion.stagger.words,
				})
				.from(ctaRef.current, { autoAlpha: 0, y: motion.y }, "<0.3");
		},
	});

	return (
		<section
			data-reveal
			ref={containerRef}
			className={clsx("container", section.section)}
			aria-labelledby="contacto-title"
		>
			<h2 ref={titleRef} id="contacto-title" className={styles.title}>
				¿Hablamos?
			</h2>

			{/* Animate this wrapper, not the <a>: the link's opacity transition
			    (hover) would fight the GSAP fade, as in Hero's socials list. */}
			<p ref={ctaRef} className={styles.cta}>
				{/* External link: plain <a>, since next/link is for internal routes. */}
				<a
					className={styles.link}
					href="https://www.instagram.com/pasajero.studio/"
					target="_blank"
					rel="noopener noreferrer"
					aria-label="@pasajero.studio en Instagram (se abre en una pestaña nueva)"
				>
					<svg
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="2"
						aria-hidden="true"
						focusable="false"
					>
						<rect x="3" y="3" width="18" height="18" rx="5" />
						<circle cx="12" cy="12" r="4" />
						<circle cx="17" cy="7" r="1.1" fill="currentColor" stroke="none" />
					</svg>
					@pasajero.studio
				</a>
			</p>
		</section>
	);
}
