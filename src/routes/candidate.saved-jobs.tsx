import { createFileRoute } from "@tanstack/react-router";
import { WorkspacePage } from "@/components/c2c/workspace-page";
export const Route = createFileRoute("/candidate/saved-jobs")({
  head: () => ({
    meta: [
      { title: "Saved jobs | C2C Candidate" },
      { name: "description", content: "Keep the opportunities you care about in one place." },
      { property: "og:title", content: "Saved jobs | C2C Candidate" },
      {
        property: "og:description",
        content: "Keep the opportunities you care about in one place.",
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
      title={"Saved jobs"}
      description={"Keep the opportunities you care about in one place."}
    />
  );
}
