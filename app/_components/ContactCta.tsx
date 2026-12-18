"use client";

import { useRef } from "react";
import { clsx } from "clsx";
import {
	childrenOf,
	motion,
	revealTimeline,
	splitWords,
	useMotion,
} from "@/app/_lib/motion";
import section from "./Section.module.css";
import styles from "./ContactCta.module.css";

const whatsappMessage =
	"Hola PASAJERO, vi la página del Estudio y quiero consultar por un proyecto.";

// Same arrow as CursorTooltip. Decorative: each link's aria-label already
// says where it goes.
const arrow = (
	<svg
		viewBox="0 0 10 10"
		fill="none"
		stroke="currentColor"
		strokeWidth="1.75"
		aria-hidden="true"
		focusable="false"
	>
		<path d="M1 9 9 1M3 1h6v6" />
	</svg>
);

export function ContactCta() {
	const containerRef = useRef<HTMLElement>(null);
	const titleRef = useRef<HTMLHeadingElement>(null);
	const ctaRef = useRef<HTMLUListElement>(null);

	useMotion(containerRef, {
		full: () => {
			const split = splitWords(titleRef.current);

			revealTimeline(containerRef.current)
				.from(split.words, {
					yPercent: motion.maskOffset,
					stagger: motion.stagger.words,
				})
				.from(
					childrenOf(ctaRef.current),
					{ autoAlpha: 0, y: motion.y, stagger: motion.stagger.items },
					"<0.3",
				);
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

			{/* Animate the <li>s, never the <a>s: the links have a CSS opacity
			    transition for hover, and a from() on the same element would read a
			    mid-transition opacity as its end value (same as SiteHeader).
			    External links are plain <a>, since next/link is for internal routes. */}
			<ul ref={ctaRef} className={styles.cta}>
				<li>
					<a
						className={styles.link}
						href={`https://wa.me/+5491150284161?text=${encodeURIComponent(whatsappMessage)}`}
						target="_blank"
						rel="noopener noreferrer"
						aria-label="Escribinos por WhatsApp (se abre en una pestaña nueva)"
					>
						WhatsApp
						{arrow}
					</a>
				</li>
				<li>
					<a
						className={styles.link}
						href="mailto:pasajero.studio@gmail.com"
						aria-label="Escribinos a pasajero.studio@gmail.com"
					>
						pasajero.studio@gmail.com
						{arrow}
					</a>
				</li>
				<li>
					<a
						className={styles.link}
						href="https://www.instagram.com/pasajero.studio/"
						target="_blank"
						rel="noopener noreferrer"
						aria-label="@pasajero.studio en Instagram (se abre en una pestaña nueva)"
					>
						@pasajero.studio
						{arrow}
					</a>
				</li>
			</ul>
		</section>
	);
}
