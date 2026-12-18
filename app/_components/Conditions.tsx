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
import styles from "./Conditions.module.css";

const conditions: string[] = [
	"50 % de anticipo para reservar la fecha; el resto contra entrega.",
	"Si el clima impide el rodaje, se reprograma sin costo. Si el cliente cancela con menos de 48 h de aviso, pierde el anticipo.",
	"Cada pieza incluye 2 rondas de cambios. Las rondas extra se cobran aparte.",
	"Entrega de reels en un plazo de 5 días hábiles desde la grabación o desde la recepción del material.",
	"La música se usa con licencia libre de derechos o la provee el cliente.",
	"PASAJERO STUDIO puede mostrar los trabajos en su portafolio, salvo que se acuerde lo contrario.",
	"Pagos en USD o en pesos al tipo de cambio del día del pago.",
];

export function Conditions() {
	const containerRef = useRef<HTMLElement>(null);
	const headingRef = useRef<HTMLHeadingElement>(null);
	const listRef = useRef<HTMLUListElement>(null);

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
			aria-labelledby="condiciones-title"
		>
			<h2 ref={headingRef} id="condiciones-title" className={section.heading}>
				Condiciones
			</h2>

			<ul ref={listRef} className={clsx("subgrid", styles.list)}>
				{conditions.map((condition) => (
					<li key={condition} className={styles.item}>
						{condition}
					</li>
				))}
			</ul>
		</section>
	);
}
