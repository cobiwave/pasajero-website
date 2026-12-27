import type { Media } from "@/payload-types";

/** With `depth: 1` uploads come populated; an id means the file is gone. */
export function urlOf(
	file: number | Media | null | undefined,
): string | undefined {
	return (typeof file === "object" && file?.url) || undefined;
}
