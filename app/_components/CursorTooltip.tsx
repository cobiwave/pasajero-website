"use client";

import { useEffect, useRef, type ReactNode, type RefObject } from "react";
import styles from "./CursorTooltip.module.css";

type CursorTooltipProps = {
	/** Element whose pointer movement is tracked. */
	containerRef: RefObject<HTMLElement | null>;
	/** Elements inside the container that show the tooltip while hovered. */
	targetSelector: string;
	/** Tooltip text; an external-link arrow is appended. */
	children: ReactNode;
};

/*
  Pill that follows the mouse while it is over any `targetSelector` element
  inside `containerRef`. One instance serves the whole container (event
  delegation), and it moves by writing the transform directly, so pointer
  movement never re-renders React.

  Mouse only: touch and pen have no hover, so they never show it. Decorative
  (aria-hidden): the links it sits over carry their own accessible names.
*/
export function CursorTooltip({
	containerRef,
	targetSelector,
	children,
}: CursorTooltipProps) {
	const tooltipRef = useRef<HTMLSpanElement>(null);

	useEffect(() => {
		const container = containerRef.current;
		const tooltip = tooltipRef.current;
		if (!container || !tooltip) return;

		const hide = () => {
			delete tooltip.dataset.visible;
		};

		const onMove = (event: PointerEvent) => {
			const overTarget =
				event.pointerType === "mouse" &&
				event.target instanceof Element &&
				event.target.closest(targetSelector);

			if (!overTarget) {
				hide();
				return;
			}

			// Only opacity transitions, so the first position applies instantly
			// and the pill never slides in from the corner.
			tooltip.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
			tooltip.dataset.visible = "";
		};

		container.addEventListener("pointermove", onMove);
		container.addEventListener("pointerleave", hide);
		return () => {
			container.removeEventListener("pointermove", onMove);
			container.removeEventListener("pointerleave", hide);
		};
	}, [containerRef, targetSelector]);

	return (
		<span ref={tooltipRef} className={styles.tooltip} aria-hidden="true">
			{children}
			<svg
				viewBox="0 0 10 10"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.75"
				focusable="false"
			>
				<path d="M1 9 9 1M3 1h6v6" />
			</svg>
		</span>
	);
}
