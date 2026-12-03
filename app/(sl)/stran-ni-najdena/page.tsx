import type { Metadata } from "next";
import { NotFound } from "@/components/dp/not-found";

// Never visited by this address: middleware.ts shows it, with status 404, for
// anything that does not exist.
export const metadata: Metadata = {
  title: "Strani ni mogoče najti",
  robots: { index: false, follow: false },
  alternates: {},
};

export default function SlNotFoundPage() {
  return <NotFound locale="sl" />;
}
