import { createFileRoute } from "@tanstack/react-router";
import { WorkspacePage } from "@/components/c2c/workspace-page";
export const Route = createFileRoute("/company/candidate-details")({
  head: () => ({
    meta: [
      { title: "Candidate details | C2C Company" },
      { name: "description", content: "View an authorized candidate profile and resume." },
      { property: "og:title", content: "Candidate details | C2C Company" },
      { property: "og:description", content: "View an authorized candidate profile and resume." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});
function Page() {
  return (
    <WorkspacePage
      role="company"
      title={"Candidate details"}
      description={"View an authorized candidate profile and resume."}
    />
  );
}
