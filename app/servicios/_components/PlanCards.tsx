"use client";

import { useId, useRef } from "react";
import { clsx } from "clsx";
import {
	childrenOf,
	motion,
	revealTimeline,
	splitWords,
	useMotion,
} from "@/app/_lib/motion";
import section from "./Section.module.css";
import styles from "./PlanCards.module.css";

export type Plan = {
	name: string;
	/** Amount in USD, already formatted for display (e.g. "1.000"). */
	price: string;
	includes: string[];
};

type PlanCardsProps = {
	heading: string;
	intro?: string;
	plans: Plan[];
	/** Shown before the currency, e.g. "Desde". */
	pricePrefix?: string;
	/** Shown after the amount, e.g. "por mes". */
	priceSuffix?: string;
};

export function PlanCards({
	heading,
	intro,
	plans,
	pricePrefix,
	priceSuffix,
}: PlanCardsProps) {
	const headingId = useId();
	const containerRef = useRef<HTMLElement>(null);
	const headingRef = useRef<HTMLHeadingElement>(null);
	const introRef = useRef<HTMLParagraphElement>(null);
	const cardsRef = useRef<HTMLUListElement>(null);

	useMotion(containerRef, {
		full: () => {
			const split = splitWords(headingRef.current);

			revealTimeline(containerRef.current)
				.from(split.words, {
					yPercent: motion.maskOffset,
					stagger: motion.stagger.words,
				})
				.from(
					[introRef.current, ...childrenOf(cardsRef.current)].filter(Boolean),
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
			aria-labelledby={headingId}
		>
			<header className={clsx("subgrid", section.header)}>
				<h2 ref={headingRef} id={headingId} className={section.heading}>
					{heading}
				</h2>
				{intro && (
					<p ref={introRef} className={section.lead}>
						{intro}
					</p>
				)}
			</header>

			<ul ref={cardsRef} className={clsx("subgrid", styles.cards)}>
				{plans.map((plan) => (
					<li key={plan.name} className={styles.card}>
						<h3 className={styles.name}>{plan.name}</h3>

						<p className={styles.price}>
							<span className={styles.meta}>
								{pricePrefix && `${pricePrefix} `}USD{" "}
							</span>
							<span className={styles.amount}>{plan.price}</span>
							{priceSuffix && (
								<span className={styles.meta}> {priceSuffix}</span>
							)}
						</p>

						<ul className={styles.includes}>
							{plan.includes.map((item) => (
								<li key={item}>{item}</li>
							))}
						</ul>
					</li>
				))}
			</ul>
		</section>
	);
}
