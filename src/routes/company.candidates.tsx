import { createFileRoute } from "@tanstack/react-router";
import { WorkspacePage } from "@/components/c2c/workspace-page";
export const Route = createFileRoute("/company/candidates")({
  head: () => ({
    meta: [
      { title: "Search candidates | C2C Company" },
      {
        name: "description",
        content: "Find talent by skills, education, experience and location.",
      },
      { property: "og:title", content: "Search candidates | C2C Company" },
      {
        property: "og:description",
        content: "Find talent by skills, education, experience and location.",
      },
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
      title={"Search candidates"}
      description={"Find talent by skills, education, experience and location."}
    />
  );
}
