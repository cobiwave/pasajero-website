import type { CollectionConfig } from "payload";
import { revalidateVideos } from "./revalidate-videos";

/** Preview clips and posters, stored in Vercel Blob (see payload.config.ts). */
export const Media: CollectionConfig = {
	slug: "media",
	labels: { singular: "Archivo", plural: "Archivos" },
	upload: { mimeTypes: ["video/mp4", "image/*"] },
	hooks: {
		afterChange: [revalidateVideos],
		afterDelete: [revalidateVideos],
	},
	fields: [],
};
