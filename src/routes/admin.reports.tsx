import { createFileRoute } from "@tanstack/react-router";
import { WorkspacePage } from "@/components/c2c/workspace-page";
export const Route = createFileRoute("/admin/reports")({
  head: () => ({
    meta: [
      { title: "Reports | C2C Admin" },
      { name: "description", content: "Review and handle reported platform activity." },
      { property: "og:title", content: "Reports | C2C Admin" },
      { property: "og:description", content: "Review and handle reported platform activity." },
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
      title={"Reports"}
      description={"Review and handle reported platform activity."}
    />
  );
}
