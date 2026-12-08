import { createFileRoute } from "@tanstack/react-router";
import { WorkspacePage } from "@/components/c2c/workspace-page";
export const Route = createFileRoute("/admin/companies")({
  head: () => ({
    meta: [
      { title: "Company verification | C2C Admin" },
      { name: "description", content: "Review companies and their verification status." },
      { property: "og:title", content: "Company verification | C2C Admin" },
      { property: "og:description", content: "Review companies and their verification status." },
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
      title={"Company verification"}
      description={"Review companies and their verification status."}
    />
  );
}
