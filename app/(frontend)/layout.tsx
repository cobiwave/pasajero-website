import type { Metadata } from "next";
import { GridOverlayLoader } from "@/app/_components/GridOverlayLoader";
import { SiteHeader } from "@/app/_components/SiteHeader";
import { SmoothScroll } from "@/app/_components/SmoothScroll";
import { neueHaasDisplay } from "@/app/fonts/neue-haas-display";
import "@/app/globals.css";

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
				<GridOverlayLoader />
			</body>
		</html>
	);
}
