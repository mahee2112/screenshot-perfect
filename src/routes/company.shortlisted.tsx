import { createFileRoute } from "@tanstack/react-router";
import { WorkspacePage } from "@/components/c2c/workspace-page";
export const Route = createFileRoute("/company/shortlisted")({
  head: () => ({
    meta: [
      { title: "Shortlisted candidates | C2C Company" },
      { name: "description", content: "Manage your most promising candidates." },
      { property: "og:title", content: "Shortlisted candidates | C2C Company" },
      { property: "og:description", content: "Manage your most promising candidates." },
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
      title={"Shortlisted candidates"}
      description={"Manage your most promising candidates."}
    />
  );
}
