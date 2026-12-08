import { createFileRoute } from "@tanstack/react-router";
import { WorkspacePage } from "@/components/c2c/workspace-page";
export const Route = createFileRoute("/company/applications")({
  head: () => ({
    meta: [
      { title: "Applications | C2C Company" },
      { name: "description", content: "Review applications to your open positions." },
      { property: "og:title", content: "Applications | C2C Company" },
      { property: "og:description", content: "Review applications to your open positions." },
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
      title={"Applications"}
      description={"Review applications to your open positions."}
    />
  );
}
