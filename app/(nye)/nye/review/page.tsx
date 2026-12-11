import type { Metadata } from "next";
import { Suspense } from "react";
import { EVENT_NAME } from "../../event";
import { NyeBody } from "../../_components/NyeBody";
import { readOptions } from "../../_components/review/options";
import { ReviewPanel } from "../../_components/review/ReviewPanel";

// PROTOTYPE (2026-12-11): the new page with a panel of design choices, for the owner's review
// before the Meta ad launch. Delete this route once the picks are built into /nye.

export const metadata: Metadata = {
  title: `Review: ${EVENT_NAME}`,
  robots: { index: false, follow: false },
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

/** The picks come from the address, which is request data, so the page renders inside Suspense. */
async function Review({ searchParams }: { searchParams: SearchParams }) {
  const options = readOptions(await searchParams);
  return (
    <>
      <NyeBody options={options} simulate />
      <ReviewPanel options={options} />
    </>
  );
}

export default function ReviewPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <Suspense fallback={null}>
      <Review searchParams={searchParams} />
    </Suspense>
  );
}
