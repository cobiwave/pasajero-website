import type { Metadata } from "next";
import { Conditions } from "@/app/_components/Conditions";
import { ContactCta } from "@/app/_components/ContactCta";
import { ExtrasList } from "@/app/_components/ExtrasList";
import { PlanCards, type Plan } from "@/app/_components/PlanCards";
import { ServicesIntro } from "@/app/_components/ServicesIntro";
import type { ShowcaseProps } from "@/app/_components/Showcase";
import { Works } from "@/app/_components/Works";

export const metadata: Metadata = {
	title: "Estudio — PASAJERO STUDIO",
	description:
		"Edición, videos musicales y rodajes para marcas y artistas del mundo surf, skate, arte y música.",
};

const oneOffProjects: Plan[] = [
	{
		name: "Edición de video",
		price: "200",
		includes: [
			"Edición de hasta 4 min con tus clips",
			"Música, intro y créditos",
		],
	},
	{
		name: "Media jornada de rodaje",
		pricePrefix: "Desde",
		price: "150",
		includes: [
			"Hasta 4 h con cámara Sony FX30",
			"Grabación en log",
			"Material en bruto",
		],
	},
	{
		name: "Jornada completa de rodaje",
		pricePrefix: "Desde",
		price: "280",
		includes: [
			"Hasta 8 h con cámara Sony FX30",
			"Grabación en log",
			"Material en bruto",
		],
	},
	{
		name: "Video musical",
		pricePrefix: "Desde",
		price: "650",
		includes: [
			"Rodaje de hasta 8 h con Sony FX30",
			"Edición completa y colorización",
			"1 versión vertical para redes",
		],
	},
];

/*
  Placeholder content: both showcases use the home page's loop until the real
  clips exist. Drop each clip in /public/videos and point `src` (and `poster`)
  at it.
*/
const placeholder = {
	src: "/videos/placeholder.mp4",
	poster: "/videos/placeholder.webp",
};

const showcases: ShowcaseProps[] = [
	{
		heading: "Video musical",
		description:
			"Un plano secuencia de 9 minutos, sin un solo corte: un EP de 3 canciones en una sola toma. Rodaje en Sony FX30 en log, edición y colorización.",
		videos: [
			{
				youtubeId: "O7Vcb10u-7M",
				title:
					"TIEMPO por NERO BARUTA | Antes de que vayas - El Tiempo que no estás - Ni terminamos ese vino",
				...placeholder,
			},
		],
		testimonial: {
			quote:
				"Fue increíble cómo pude ver que llevamos una idea poco convencional a una versión final que representa perfectamente la música.",
			author: "Ronald Méndez",
			role: "músico y líder de Nero Baruta",
		},
	},
	{
		heading: "Video part",
		description:
			"Un bodyboarder llegó con 18 minutos de clips en bruto y se fue con un part listo para publicar: selección, música, intro y créditos. Como extra, 3 reels verticales para redes.",
		videos: [
			{
				youtubeId: "8PNkJbSEhr4",
				title: "Leoylan Montesinos | PASAJERO | BODYBOARD",
				src: "/videos/leoylan/PREVIEW_VIDEO.mp4",
				poster: "/videos/leoylan/PREVIEW_IMG.jpg",
			},
		],
		testimonial: {
			quote:
				"Tenía un montón de clips que nunca iba a editar. Se los pasé tal cual y me devolvieron un part que de verdad se siente mío.",
			author: "Leoylan Montesinos",
			role: "bodyboarder",
		},
		inverted: true,
	},
];

export default function EstudioPage() {
	return (
		<main>
			<ServicesIntro />
			<Works showcases={showcases} />
			<PlanCards heading="Proyectos únicos" plans={oneOffProjects} />
			<ExtrasList />
			<Conditions />
			<ContactCta />
		</main>
	);
}
