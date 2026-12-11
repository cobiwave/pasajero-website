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
import styles from "./ExtrasList.module.css";

type Extra = { concept: string; price: string };

const extras: Extra[] = [
	{
		concept: "Reel adicional (editado a partir de material existente)",
		price: "USD 40",
	},
	{ concept: "Pack de 10 fotos editadas", price: "USD 60" },
	{ concept: "Ronda de cambios adicional", price: "USD 20" },
	{
		concept:
			"Versiones para anuncios (formatos 4:5 y 1:1 o hooks alternativos)",
		price: "USD 30 por pieza",
	},
	{ concept: "Entrega urgente (menos de 72 h)", price: "+30 %" },
	{ concept: "Traslado fuera de CABA", price: "A cotizar" },
];

export function ExtrasList() {
	const containerRef = useRef<HTMLElement>(null);
	const headingRef = useRef<HTMLHeadingElement>(null);
	const listRef = useRef<HTMLDListElement>(null);

	useMotion(containerRef, {
		full: () => {
			const split = splitWords(headingRef.current);

			revealTimeline(containerRef.current)
				.from(split.words, {
					yPercent: motion.maskOffset,
					stagger: motion.stagger.words,
				})
				.from(
					childrenOf(listRef.current),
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
			aria-labelledby="extras-title"
		>
			<h2 ref={headingRef} id="extras-title" className={section.heading}>
				Extras
			</h2>

			<dl ref={listRef} className={clsx("subgrid", styles.list)}>
				{extras.map((extra) => (
					<div key={extra.concept} className={clsx("subgrid", styles.row)}>
						<dt className={styles.concept}>{extra.concept}</dt>
						<dd className={styles.price}>{extra.price}</dd>
					</div>
				))}
			</dl>
		</section>
	);
}
