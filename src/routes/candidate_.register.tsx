import { createFileRoute } from "@tanstack/react-router";
import { AuthEntry } from "@/components/c2c/auth-entry";
export const Route = createFileRoute("/candidate_/register")({
  head: () => ({
    meta: [
      { title: "Candidate Registration | C2C" },
      { name: "description", content: "Join Campus to Corporate as a candidate." },
      { property: "og:title", content: "Candidate Registration | C2C" },
      { property: "og:description", content: "Join Campus to Corporate as a candidate." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <AuthEntry role="candidate" register={true} />,
});
