import { createFileRoute } from "@tanstack/react-router";
import { WorkspacePage } from "@/components/c2c/workspace-page";
export const Route = createFileRoute("/admin/jobs")({
  head: () => ({
    meta: [
      { title: "Job management | C2C Admin" },
      { name: "description", content: "Monitor job postings across the platform." },
      { property: "og:title", content: "Job management | C2C Admin" },
      { property: "og:description", content: "Monitor job postings across the platform." },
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
      title={"Job management"}
      description={"Monitor job postings across the platform."}
    />
  );
}
