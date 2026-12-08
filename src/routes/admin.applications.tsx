import { createFileRoute } from "@tanstack/react-router";
import { WorkspacePage } from "@/components/c2c/workspace-page";
export const Route = createFileRoute("/admin/applications")({
  head: () => ({
    meta: [
      { title: "Applications | C2C Admin" },
      { name: "description", content: "Monitor platform application activity." },
      { property: "og:title", content: "Applications | C2C Admin" },
      { property: "og:description", content: "Monitor platform application activity." },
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
      title={"Applications"}
      description={"Monitor platform application activity."}
    />
  );
}
