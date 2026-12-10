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
import styles from "./ServicesIntro.module.css";

export function ServicesIntro() {
	const containerRef = useRef<HTMLElement>(null);
	const titleRef = useRef<HTMLHeadingElement>(null);
	const summaryRef = useRef<HTMLParagraphElement>(null);

	useMotion(containerRef, {
		full: () => {
			const split = splitWords(titleRef.current);

			// Above the fold, so it plays on load (no trigger), like Hero.
			revealTimeline()
				.from(split.words, {
					yPercent: motion.maskOffset,
					stagger: motion.stagger.words,
				})
				.from(summaryRef.current, { autoAlpha: 0, y: motion.y }, "<0.3");
		},
	});

	return (
		<section
			data-reveal
			ref={containerRef}
			className={clsx("container", section.section, styles.intro)}
			aria-labelledby="servicios-title"
		>
			<h1 ref={titleRef} id="servicios-title" className={styles.title}>
				Servicios y tarifas
			</h1>

			<p ref={summaryRef} className={styles.summary}>
				Producción y edición audiovisual para marcas, artistas y proyectos del
				mundo surf, outdoor y lifestyle. Precios en USD, válidos a diciembre
				2026.
			</p>
		</section>
	);
}
