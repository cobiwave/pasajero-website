import { revalidateTag } from "next/cache";
import type { PayloadRequest } from "payload";

/** Cache tag of the home videos (see app/_lib/videos.ts). */
export const VIDEOS_TAG = "videos";

/** Cache tag of the interview episodes (see app/_lib/episodes.ts). */
export const EPISODES_TAG = "episodes";

/**
 * Returns a hook that marks the given tags as stale after an edit in the
 * admin. Scripts run outside Next, where revalidateTag throws; they pass
 * `context.skipRevalidate`.
 */
export function revalidate(...tags: string[]) {
	return ({ req }: { req: PayloadRequest }) => {
		if (req.context.skipRevalidate) return;
		for (const tag of tags) revalidateTag(tag, "max");
	};
}
