import { createFileRoute } from "@tanstack/react-router";
import { WorkspacePage } from "@/components/c2c/workspace-page";
export const Route = createFileRoute("/candidate/applications")({
  head: () => ({
    meta: [
      { title: "Applications | C2C Candidate" },
      { name: "description", content: "Follow the progress of your job applications." },
      { property: "og:title", content: "Applications | C2C Candidate" },
      { property: "og:description", content: "Follow the progress of your job applications." },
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
      title={"Applications"}
      description={"Follow the progress of your job applications."}
    />
  );
}
