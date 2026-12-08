import { createFileRoute } from "@tanstack/react-router";
import { WorkspacePage } from "@/components/c2c/workspace-page";
export const Route = createFileRoute("/admin/candidates")({
  head: () => ({
    meta: [
      { title: "Candidate management | C2C Admin" },
      { name: "description", content: "Manage candidate accounts across the platform." },
      { property: "og:title", content: "Candidate management | C2C Admin" },
      { property: "og:description", content: "Manage candidate accounts across the platform." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});
function Page() {
  return (
    <WorkspacePage
      role="admin"
      title={"Candidate management"}
      description={"Manage candidate accounts across the platform."}
    />
  );
}
