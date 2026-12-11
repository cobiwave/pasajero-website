import type { Metadata } from "next";
import { Conditions } from "@/app/_components/Conditions";
import { ContactCta } from "@/app/_components/ContactCta";
import { ExtrasList } from "@/app/_components/ExtrasList";
import { PlanCards, type Plan } from "@/app/_components/PlanCards";
import { ServicesIntro } from "@/app/_components/ServicesIntro";
import type { ShowcaseProps } from "@/app/_components/Showcase";
import { Works } from "@/app/_components/Works";

export const metadata: Metadata = {
	title: "Servicios y tarifas — PASAJERO STUDIO",
	description:
		"Edición, videos musicales y rodajes para marcas y artistas del mundo surf, outdoor y lifestyle. Proyectos con precio cerrado en USD.",
};

const oneOffProjects: Plan[] = [
	{
		name: "Edición de video part / edit",
		price: "200",
		includes: [
			"Edición de hasta 4 min con tus clips",
			"Música, intro y créditos",
		],
	},
	{
		name: "Video musical",
		price: "500",
		includes: [
			"Media jornada de rodaje (hasta 4 h)",
			"Edición completa y colorización",
			"1 versión vertical para redes",
		],
	},
	{
		name: "Media jornada de rodaje",
		price: "150",
		includes: [
			"Hasta 4 h con cámara Sony FX30",
			"Grabación en log",
			"Material en bruto",
		],
	},
	{
		name: "Jornada completa de rodaje",
		price: "280",
		includes: ["Hasta 8 h", "Material en bruto"],
	},
];

const showcases: ShowcaseProps[] = [
	{
		heading: "Video musical",
		description: "Rodaje en Sony FX30 en log, edición completa y colorización.",
		videos: [{ id: "O7Vcb10u-7M", title: "TIEMPO" }],
		testimonial: {
			quote: "Texto de ejemplo para el testimonio del artista sobre el video.",
			author: "Ronald Méndez",
			role: "músico y compositor",
		},
	},
	{
		heading: "Surf film",
		description:
			"Edición completa a partir del material del cliente: música, intro, créditos y 3 reels para redes.",
		videos: [
			{ id: "8PNkJbSEhr4", title: "Video part de bodyboard (placeholder)" },
		],
		testimonial: {
			quote:
				"Texto de ejemplo para el testimonio del cliente sobre el video part.",
			author: "Leoylan Montesinos",
			role: "bodyboarder",
		},
		inverted: true,
	},
];

export default function ServiciosPage() {
	return (
		// The site is lang="en"; this page is in Spanish.
		<main lang="es">
			<ServicesIntro />
			<PlanCards
				heading="Proyectos únicos"
				plans={oneOffProjects}
				pricePrefix="Desde"
			/>
			<Works showcases={showcases} />
			<ExtrasList />
			<Conditions />
			<ContactCta />
		</main>
	);
}
