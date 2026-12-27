import "server-only";
import config from "@payload-config";
import { cacheLife, cacheTag } from "next/cache";
import { getPayload } from "payload";
import { EPISODES_TAG } from "@/collections/revalidate";
import { urlOf } from "./media-url";

export type Episode = {
	number: number;
	guest: string;
	description: string;
	youtubeId: string;
	/** URL of the preview loop; without it only the poster shows. */
	src?: string;
	poster?: string;
};

/**
 * The interview episodes from Payload, newest first. Cached for a day, or
 * until an edit in the admin revalidates EPISODES_TAG.
 */
export async function getEpisodes(): Promise<Episode[]> {
	"use cache";
	cacheLife("days");
	cacheTag(EPISODES_TAG);

	const payload = await getPayload({ config });
	const { docs } = await payload.find({
		collection: "episodes",
		sort: "-number",
		depth: 1,
		pagination: false,
	});

	return docs.map((episode) => ({
		number: episode.number,
		guest: episode.guest,
		description: episode.description,
		youtubeId: episode.youtubeId,
		src: urlOf(episode.preview),
		poster: urlOf(episode.poster),
	}));
}
