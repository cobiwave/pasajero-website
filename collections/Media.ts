import type { CollectionConfig } from "payload";
import { EPISODES_TAG, revalidate, VIDEOS_TAG } from "./revalidate";

/** Preview clips and posters, stored in Vercel Blob (see payload.config.ts). */
export const Media: CollectionConfig = {
	slug: "media",
	labels: { singular: "Media", plural: "Media" },
	upload: { mimeTypes: ["video/mp4", "image/*"] },
	hooks: {
		afterChange: [revalidate(VIDEOS_TAG, EPISODES_TAG)],
		afterDelete: [revalidate(VIDEOS_TAG, EPISODES_TAG)],
	},
	fields: [],
};
