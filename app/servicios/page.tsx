import type { Metadata } from "next";
import { Conditions } from "./_components/Conditions";
import { ContactCta } from "./_components/ContactCta";
import { ExtrasList } from "./_components/ExtrasList";
import { PlanCards, type Plan } from "./_components/PlanCards";
import { ServicesIntro } from "./_components/ServicesIntro";
import type { ShowcaseProps } from "./_components/Showcase";
import { Works } from "./_components/Works";

export const metadata: Metadata = {
	title: "Servicios y tarifas — PASAJERO STUDIO",
	description:
		"Planes mensuales de reels, edición y rodajes para marcas y artistas del mundo surf, outdoor y lifestyle. Precios en USD.",
};

const monthlyPlans: Plan[] = [
	{
		name: "Solo edición",
		price: "220",
		includes: [
			"8 reels por mes",
			"Sin grabación: vos grabás o nos pasás el material",
			"Edición, música y subtítulos",
			"2 rondas de cambios por reel",
		],
	},
	{
		name: "Básico",
		price: "450",
		includes: [
			"8 reels por mes",
			"1 jornada de contenido (hasta 4 h)",
			"Edición, color, música y subtítulos",
			"2 rondas de cambios",
		],
	},
	{
		name: "Pro",
		price: "700",
		includes: [
			"12 reels por mes",
			"2 jornadas (hasta 4 h c/u)",
			"Todo lo del Básico",
			"Ideas y guiones de cada reel",
		],
	},
	{
		name: "Full",
		price: "1.000",
		includes: [
			"16 reels por mes",
			"2 jornadas (hasta 4 h c/u)",
			"Todo lo del Pro",
			"Calendario de publicación y copys",
			"15 fotos editadas",
		],
	},
];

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
		heading: "Video part de bodyboard",
		description:
			"Edición completa a partir del material del cliente: música, intro, créditos y 3 reels para redes.",
		// TODO: reemplazar con los videos reales (placeholders: cortos abiertos de Blender).
		videos: [
			{ id: "aqz-KE-bpKQ", title: "Video part de bodyboard (placeholder)" },
			{ id: "eRsGyueVLvQ", title: "Reel del video part (placeholder)" },
		],
		// TODO: reemplazar con el testimonio real.
		testimonial: {
			quote:
				"Texto de ejemplo para el testimonio del cliente sobre el video part.",
			author: "Nombre Apellido",
			role: "Bodyboarder",
		},
	},
	{
		heading: "Video musical",
		description:
			"Rodaje en Sony FX30 en log, fotos, edición y colorización completa.",
		// TODO: reemplazar con los videos reales (placeholders: cortos abiertos de Blender).
		videos: [
			{ id: "R6MlUcmOul8", title: "Video musical (placeholder)" },
			{ id: "WhWc3b3KhnY", title: "Detrás de escena (placeholder)" },
		],
		// TODO: reemplazar con el testimonio real.
		testimonial: {
			quote: "Texto de ejemplo para el testimonio del artista sobre el video.",
			author: "Nombre Apellido",
			role: "Artista",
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
				heading="Planes mensuales de reels"
				intro="Pensados para marcas que necesitan publicar contenido de forma constante. Contrato mínimo de 3 meses."
				plans={monthlyPlans}
				priceSuffix="por mes"
			/>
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
