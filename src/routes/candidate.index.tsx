import { createFileRoute } from "@tanstack/react-router";
import { WorkspacePage } from "@/components/c2c/workspace-page";
export const Route = createFileRoute("/candidate/")({
  head: () => ({
    meta: [
      { title: "Candidate Dashboard | C2C" },
      {
        name: "description",
        content: "Your opportunities, applications and career progress, in one place.",
      },
      { property: "og:title", content: "Candidate Dashboard | C2C" },
      {
        property: "og:description",
        content: "Your opportunities, applications and career progress, in one place.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <WorkspacePage
      role="candidate"
      title="Dashboard"
      description={"Your opportunities, applications and career progress, in one place."}
      dashboard
    />
  ),
});
