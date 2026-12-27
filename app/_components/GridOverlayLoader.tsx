"use client";

import dynamic from "next/dynamic";

/*
  Dev-only. NODE_ENV is inlined at build time, so in production this ternary
  folds to `() => null` and the import() is dropped — the overlay's JS and CSS
  never reach the production bundle.

  It is a Client Component on purpose: calling dynamic() from the root layout
  (a Server Component inside a route group) makes `next dev` log "Could not
  validate `instant`" on every request (Next 16.4.5).
*/
export const GridOverlayLoader =
	process.env.NODE_ENV === "development"
		? dynamic(() => import("./GridOverlay").then((m) => m.GridOverlay))
		: () => null;
