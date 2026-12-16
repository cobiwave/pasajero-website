"use client";

import { useEffect } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import { gsap, ScrollTrigger, smoothScroll } from "@/app/_lib/motion";

/*
  Site-wide smooth scroll (Lenis), rendered once in the root layout. `root`
  makes Lenis drive the window scroll itself, so the page needs no wrapper
  divs and position: sticky (SiteHeader) keeps working. Any client component
  can reach the instance with `useLenis()` from "lenis/react", e.g. for
  `lenis.scrollTo()`.

  Lenis runs on GSAP's ticker, not its own requestAnimationFrame loop, and
  updates ScrollTrigger on every scroll, so scroll-triggered reveals read the
  same smoothed position in the same frame.
*/
export function SmoothScroll() {
	const lenis = useLenis();

	useEffect(() => {
		if (!lenis) return;

		const update = () => ScrollTrigger.update();
		const raf = (time: number) => lenis.raf(time * 1000);

		lenis.on("scroll", update);
		gsap.ticker.add(raf);
		// No lag smoothing: after a long frame, scroll catches up instead of lagging.
		gsap.ticker.lagSmoothing(0);

		return () => {
			lenis.off("scroll", update);
			gsap.ticker.remove(raf);
			gsap.ticker.lagSmoothing(500, 33); // GSAP's defaults
		};
	}, [lenis]);

	return <ReactLenis root options={smoothScroll} />;
}
