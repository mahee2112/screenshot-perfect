import { createFileRoute } from "@tanstack/react-router";
import { WorkspacePage } from "@/components/c2c/workspace-page";
export const Route = createFileRoute("/company/profile")({
  head: () => ({
    meta: [
      { title: "Company profile | C2C Company" },
      { name: "description", content: "Manage your company information and locations." },
      { property: "og:title", content: "Company profile | C2C Company" },
      { property: "og:description", content: "Manage your company information and locations." },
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
      title={"Company profile"}
      description={"Manage your company information and locations."}
    />
  );
}
