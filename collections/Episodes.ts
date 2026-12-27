import type { CollectionConfig } from "payload";
import { EPISODES_TAG, revalidate } from "./revalidate";

/** The interview series on /entrevistas, shown newest first by `number`. */
export const Episodes: CollectionConfig = {
	slug: "episodes",
	labels: { singular: "Entrevista", plural: "Entrevistas" },
	defaultSort: "-number",
	admin: {
		useAsTitle: "guest",
		defaultColumns: ["number", "guest", "youtubeId"],
	},
	hooks: {
		afterChange: [revalidate(EPISODES_TAG)],
		afterDelete: [revalidate(EPISODES_TAG)],
	},
	fields: [
		{
			name: "number",
			label: "Número de episodio",
			type: "number",
			required: true,
			unique: true,
			min: 1,
			admin: {
				step: 1,
				description: "Define el orden: el más alto aparece primero.",
			},
			validate: (value: number | null | undefined) =>
				(Number.isInteger(value) && Number(value) >= 1) ||
				"Ingresa un número entero, desde 1.",
		},
		{ name: "guest", label: "Invitado/a", type: "text", required: true },
		{
			name: "description",
			label: "Descripción",
			type: "textarea",
			required: true,
		},
		{
			name: "youtubeId",
			label: "ID de YouTube",
			type: "text",
			required: true,
			admin: {
				description: "Lo que va después de «v=» en la URL del video.",
			},
		},
		{
			name: "poster",
			label: "Imagen de portada",
			type: "upload",
			relationTo: "media",
			required: true,
			filterOptions: { mimeType: { contains: "image" } },
		},
		{
			name: "preview",
			label: "Preview (.mp4 corto, sin sonido)",
			type: "upload",
			relationTo: "media",
			filterOptions: { mimeType: { equals: "video/mp4" } },
			admin: {
				description: "Opcional: sin preview se ve la imagen de portada.",
			},
		},
	],
};
