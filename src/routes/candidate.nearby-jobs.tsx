import { createFileRoute } from "@tanstack/react-router";
import { WorkspacePage } from "@/components/c2c/workspace-page";
export const Route = createFileRoute("/candidate/nearby-jobs")({
  head: () => ({
    meta: [
      { title: "Nearby jobs | C2C Candidate" },
      { name: "description", content: "Explore opportunities around your preferred location." },
      { property: "og:title", content: "Nearby jobs | C2C Candidate" },
      {
        property: "og:description",
        content: "Explore opportunities around your preferred location.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});
function Page() {
  return (
    <WorkspacePage
      role="candidate"
      title={"Nearby jobs"}
      description={"Explore opportunities around your preferred location."}
    />
  );
}
