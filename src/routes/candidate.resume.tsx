import { createFileRoute } from "@tanstack/react-router";
import { WorkspacePage } from "@/components/c2c/workspace-page";
export const Route = createFileRoute("/candidate/resume")({
  head: () => ({
    meta: [
      { title: "My resume | C2C Candidate" },
      { name: "description", content: "Manage the resume you share with employers." },
      { property: "og:title", content: "My resume | C2C Candidate" },
      { property: "og:description", content: "Manage the resume you share with employers." },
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
      title={"My resume"}
      description={"Manage the resume you share with employers."}
    />
  );
}
