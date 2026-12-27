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
		<html
			lang="es"
			className={neueHaasDisplay.variable}
			suppressHydrationWarning
		>
			<body>
				<SmoothScroll />
				<SiteHeader />
				{children}
				<GridOverlayLoader />
			</body>
		</html>
	);
}
