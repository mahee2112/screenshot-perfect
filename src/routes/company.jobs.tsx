import { createFileRoute } from "@tanstack/react-router";
import { WorkspacePage } from "@/components/c2c/workspace-page";
export const Route = createFileRoute("/company/jobs")({
  head: () => ({
    meta: [
      { title: "Manage jobs | C2C Company" },
      { name: "description", content: "Keep track of your company’s job postings." },
      { property: "og:title", content: "Manage jobs | C2C Company" },
      { property: "og:description", content: "Keep track of your company’s job postings." },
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
      title={"Manage jobs"}
      description={"Keep track of your company’s job postings."}
    />
  );
}
