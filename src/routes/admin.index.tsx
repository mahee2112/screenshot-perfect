import { createFileRoute } from "@tanstack/react-router";
import { WorkspacePage } from "@/components/c2c/workspace-page";
export const Route = createFileRoute("/admin/")({
  head: () => ({
    meta: [
      { title: "Admin Dashboard | C2C" },
      {
        name: "description",
        content: "An overview of recruitment activity across Campus to Corporate.",
      },
      { property: "og:title", content: "Admin Dashboard | C2C" },
      {
        property: "og:description",
        content: "An overview of recruitment activity across Campus to Corporate.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <WorkspacePage
      role="admin"
      title="Dashboard"
      description={"An overview of recruitment activity across Campus to Corporate."}
      dashboard
    />
  ),
});
