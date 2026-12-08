import { createFileRoute } from "@tanstack/react-router";
import { AuthEntry } from "@/components/c2c/auth-entry";
export const Route = createFileRoute("/candidate_/login")({
  head: () => ({
    meta: [
      { title: "Candidate Login | C2C" },
      { name: "description", content: "Access your C2C candidate account." },
      { property: "og:title", content: "Candidate Login | C2C" },
      { property: "og:description", content: "Access your C2C candidate account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <AuthEntry role="candidate" register={false} />,
});
