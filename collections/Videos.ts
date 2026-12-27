import type { CollectionConfig } from "payload";
import { revalidate, VIDEOS_TAG } from "./revalidate";

/** The home grid. Drag the rows in the admin list to change the order. */
export const Videos: CollectionConfig = {
	slug: "videos",
	labels: { singular: "Video", plural: "Videos" },
	orderable: true,
	admin: {
		useAsTitle: "title",
		defaultColumns: ["title", "youtubeId", "captionSize"],
	},
	hooks: {
		afterChange: [revalidate(VIDEOS_TAG)],
		afterDelete: [revalidate(VIDEOS_TAG)],
	},
	fields: [
		{ name: "title", label: "Título", type: "text", required: true },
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
			name: "preview",
			label: "Preview (.mp4 corto, sin sonido)",
			type: "upload",
			relationTo: "media",
			required: true,
			filterOptions: { mimeType: { equals: "video/mp4" } },
		},
		{
			name: "poster",
			label: "Imagen de portada",
			type: "upload",
			relationTo: "media",
			filterOptions: { mimeType: { contains: "image" } },
		},
		{
			name: "captionSize",
			label: "Tamaño del título",
			type: "select",
			required: true,
			defaultValue: "large",
			options: [
				{ label: "Grande", value: "large" },
				{ label: "Pequeño", value: "small" },
			],
		},
	],
};
