import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { SiteHeader } from "./_components/SiteHeader";
import { SmoothScroll } from "./_components/SmoothScroll";
import { neueHaasDisplay } from "./fonts/neue-haas-display";
import "./globals.css";

/*
  Dev-only. NODE_ENV is inlined at build time, so in production this ternary
  folds to `() => null` and the import() is dropped — the overlay's JS and CSS
  never reach the production bundle.
*/
const GridOverlay =
	process.env.NODE_ENV === "development"
		? dynamic(() =>
				import("./_components/GridOverlay").then((m) => m.GridOverlay),
			)
		: () => null;

export const metadata: Metadata = {
	title: "PASAJERO STUDIO",
	description:
		"Un espacio independiente de fotografía, cine y conversación. Obras originales y entrevistas desde PASAJERO.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
	return (
		/*
		  suppressHydrationWarning: Chrome on iOS adds its own attribute to <html>
		  (`__gcrremoteframetoken`) before React hydrates. It only silences
		  attribute mismatches on <html> itself, not on its children.
		*/
		<html
			lang="es"
			className={neueHaasDisplay.variable}
			suppressHydrationWarning
		>
			<body>
				{/* Sections with data-reveal are hidden until GSAP runs; show them without JS. */}
				<noscript>
					<style>{"[data-reveal] { visibility: visible !important; }"}</style>
				</noscript>
				<SmoothScroll />
				<SiteHeader />
				{children}
				<GridOverlay />
			</body>
		</html>
	);
}
