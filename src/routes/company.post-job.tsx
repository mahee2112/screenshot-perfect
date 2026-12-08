import { createFileRoute } from "@tanstack/react-router";
import { WorkspacePage } from "@/components/c2c/workspace-page";
export const Route = createFileRoute("/company/post-job")({
  head: () => ({
    meta: [
      { title: "Post a job | C2C Company" },
      {
        name: "description",
        content: "Create your next job opportunity and define candidate eligibility.",
      },
      { property: "og:title", content: "Post a job | C2C Company" },
      {
        property: "og:description",
        content: "Create your next job opportunity and define candidate eligibility.",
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
      title={"Post a job"}
      description={"Create your next job opportunity and define candidate eligibility."}
    />
  );
}
