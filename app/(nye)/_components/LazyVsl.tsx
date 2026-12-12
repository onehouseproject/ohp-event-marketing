"use client";

import dynamic from "next/dynamic";

/**
 * The sales video, loaded only when the hero shows it. While `VSL.show` is false the page
 * downloads none of the Mux player's code. The hero imports this, not `Vsl` itself: a Server
 * Component's own dynamic import does not split a Client Component's code.
 */
export const LazyVsl = dynamic(() => import("./Vsl").then((module) => module.Vsl));
