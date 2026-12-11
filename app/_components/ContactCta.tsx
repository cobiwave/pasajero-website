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
						<svg
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="2"
							strokeLinecap="round"
							strokeLinejoin="round"
							aria-hidden="true"
							focusable="false"
						>
							<path d="M3.5 20.5l1.3-4A8.5 8.5 0 1 1 8 19.3z" />
							<path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 .8a5 5 0 0 1-2.8-2.8l.8-1-1-2z" />
						</svg>
						WhatsApp
					</a>
				</li>
				<li>
					<a
						className={styles.link}
						href="mailto:pasajero.studio@gmail.com"
						aria-label="Escribinos a pasajero.studio@gmail.com"
					>
						<svg
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="2"
							strokeLinejoin="round"
							aria-hidden="true"
							focusable="false"
						>
							<rect x="3" y="5" width="18" height="14" rx="2" />
							<path d="M3 7l9 6 9-6" />
						</svg>
						pasajero.studio@gmail.com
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
				</li>
			</ul>
		</section>
	);
}
