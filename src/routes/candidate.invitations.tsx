import { createFileRoute } from "@tanstack/react-router";
import { WorkspacePage } from "@/components/c2c/workspace-page";
export const Route = createFileRoute("/candidate/invitations")({
  head: () => ({
    meta: [
      { title: "Invitations | C2C Candidate" },
      { name: "description", content: "Explore invitations from companies interested in you." },
      { property: "og:title", content: "Invitations | C2C Candidate" },
      {
        property: "og:description",
        content: "Explore invitations from companies interested in you.",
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
      title={"Invitations"}
      description={"Explore invitations from companies interested in you."}
    />
  );
}
