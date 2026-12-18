"use client";

import { useEffect, useRef } from "react";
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
const navLinks = [
	{ href: "/estudio", label: "Estudio" },
	{ href: "/entrevistas", label: "Entrevistas" },
	{ href: "/archivo", label: "Archivo" },
] as const;

/* Inline nav from tablet up; below it, the "Menú" button. Matches 48em in
   SiteHeader.module.css. */
const INLINE_NAV = "(min-width: 48em)";

/*
  Site-wide header, rendered once in the root layout: wordmark on the left,
  nav centered. On mobile the nav moves into a full-screen menu (a modal
  <dialog>, so focus is trapped and Escape closes it). The menu opens and
  closes instantly, with no animation.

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
	const toggleRef = useRef<HTMLSpanElement>(null);
	const menuRef = useRef<HTMLDialogElement>(null);

	const openMenu = () => menuRef.current?.showModal();
	const closeMenu = () => menuRef.current?.close();

	// Close the menu if the viewport grows past the breakpoint while it's open.
	useEffect(() => {
		const query = window.matchMedia(INLINE_NAV);
		const onChange = () => {
			if (query.matches) menuRef.current?.close();
		};
		query.addEventListener("change", onChange);
		return () => query.removeEventListener("change", onChange);
	}, []);

	/*
	  The header persists across client navigations, so this plays once per load.
	  Tweens target the wordmark's and the toggle's inner spans and the <li>s,
	  never the links or the button: those have a CSS opacity transition for
	  hover, and a from() on the same element would read a mid-transition
	  opacity as its end value (it left "Menú" stuck near opacity 0).
	*/
	useMotion(headerRef, {
		full: () => {
			revealTimeline().from(
				[nameRef.current, ...childrenOf(navRef.current), toggleRef.current],
				{ autoAlpha: 0, y: 16, stagger: motion.stagger.words },
			);
		},
	});

	const isActive = (href: string) =>
		pathname === href || pathname.startsWith(`${href}/`);

	return (
		<header data-reveal ref={headerRef} className={styles.header}>
			<div className={clsx("container", styles.bar)}>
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
						{navLinks.map(({ href, label }) => (
							<li key={href}>
								<Link
									href={href}
									className={styles.navLink}
									aria-current={isActive(href) ? "page" : undefined}
								>
									{label}
								</Link>
							</li>
						))}
					</ul>
				</nav>

				<button
					type="button"
					className={styles.toggle}
					aria-haspopup="dialog"
					aria-controls="site-menu"
					onClick={openMenu}
				>
					<span ref={toggleRef} className={styles.toggleText}>
						Menú
					</span>
				</button>
			</div>

			<dialog
				ref={menuRef}
				id="site-menu"
				className={styles.menu}
				aria-label="Menú"
			>
				<div className={clsx("container", styles.menuInner)}>
					<Link
						href="/"
						className={clsx(stretchPro.variable, styles.name)}
						aria-current={isHome ? "page" : undefined}
						onClick={closeMenu}
					>
						PASAJERO
					</Link>

					<button
						type="button"
						className={styles.toggle}
						onClick={closeMenu}
						autoFocus
					>
						Cerrar
					</button>

					<nav className={styles.menuNav} aria-label="Principal">
						<ul>
							{navLinks.map(({ href, label }) => (
								<li key={href}>
									<Link
										href={href}
										className={styles.menuLink}
										aria-current={isActive(href) ? "page" : undefined}
										onClick={closeMenu}
									>
										{label}
									</Link>
								</li>
							))}
						</ul>
					</nav>
				</div>
			</dialog>
		</header>
	);
}
