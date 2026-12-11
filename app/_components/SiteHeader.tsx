"use client";

import { useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import { stretchPro } from "@/app/fonts/stretch-pro";
import {
	childrenOf,
	motion,
	revealTimeline,
	useMotion,
} from "@/app/_lib/motion";
import styles from "./SiteHeader.module.css";

/*
  Internal pages, in display order. Add a route here once its page exists
  ("Obra" for original work, "Tienda" for the shop), so the nav never links
  to a 404.
*/
const navLinks = [{ href: "/estudio", label: "Estudio" }] as const;

/*
  Site-wide header, rendered once in the root layout. On the home page it
  floats over the Hero video (light type); elsewhere it sits in the flow.

  usePathname resolves at build time on static routes, so no Suspense boundary
  is needed with cacheComponents. A future dynamic route without
  generateStaticParams (e.g. a product page) would need one around this.
*/
export function SiteHeader() {
	const pathname = usePathname();
	const isHome = pathname === "/";

	const headerRef = useRef<HTMLElement>(null);
	const nameRef = useRef<HTMLSpanElement>(null);
	const navRef = useRef<HTMLUListElement>(null);
	const socialsRef = useRef<HTMLUListElement>(null);

	/*
	  The header persists across client navigations, so this plays once per load.
	  Tweens target the wordmark's inner span and the <li>s, never the links:
	  the links have a CSS opacity transition for hover, and a from() on the
	  same element would read a mid-transition opacity as its end value.
	*/
	useMotion(headerRef, {
		full: () => {
			revealTimeline().from(
				[
					nameRef.current,
					...childrenOf(navRef.current),
					...childrenOf(socialsRef.current),
				],
				{ autoAlpha: 0, y: 16, stagger: motion.stagger.words },
			);
		},
	});

	return (
		<header
			data-reveal
			ref={headerRef}
			className={clsx(styles.header, isHome && styles.overlay)}
		>
			<div className={clsx("container", styles.inner)}>
				<Link
					href="/"
					className={clsx(stretchPro.variable, styles.name)}
					aria-current={isHome ? "page" : undefined}
				>
					<span ref={nameRef} className={styles.nameText}>
						PASAJERO
					</span>
				</Link>

				<nav className={styles.nav} aria-label="Principal">
					<ul ref={navRef} className={styles.navList}>
						{navLinks.map(({ href, label }) => {
							const isActive =
								pathname === href || pathname.startsWith(`${href}/`);
							return (
								<li key={href}>
									<Link
										href={href}
										className={styles.navLink}
										aria-current={isActive ? "page" : undefined}
									>
										{label}
									</Link>
								</li>
							);
						})}
					</ul>
				</nav>

				{/* External links: plain <a>, since next/link is for internal routes. */}
				<ul
					ref={socialsRef}
					className={styles.socials}
					aria-label="PASAJERO en redes sociales"
				>
					<li>
						<a
							className={styles.social}
							href="https://www.instagram.com/pasajero.studio/"
							target="_blank"
							rel="noopener noreferrer"
							aria-label="Instagram (se abre en una pestaña nueva)"
						>
							{/* Drawn at 18/24 so its optical size matches the YouTube glyph. */}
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
								<circle
									cx="17"
									cy="7"
									r="1.1"
									fill="currentColor"
									stroke="none"
								/>
							</svg>
						</a>
					</li>
					<li>
						<a
							className={styles.social}
							href="https://www.youtube.com/@pasajero.studio"
							target="_blank"
							rel="noopener noreferrer"
							aria-label="YouTube (se abre en una pestaña nueva)"
						>
							<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
								<path
									fill="currentColor"
									d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"
								/>
							</svg>
						</a>
					</li>
				</ul>
			</div>
		</header>
	);
}
