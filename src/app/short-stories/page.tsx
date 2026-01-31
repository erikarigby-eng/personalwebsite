import type { Metadata } from "next";

import { StoriesBrowser } from "./StoriesBrowser";

export const metadata: Metadata = {
  title: "Short Stories",
  description:
    "Browse Erika Rigby's short stories with genre filters and search.",
};

export default function ShortStoriesPage() {
  return <StoriesBrowser />;
}

