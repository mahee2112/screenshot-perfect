import { createFileRoute } from "@tanstack/react-router";
import { WorkspacePage } from "@/components/c2c/workspace-page";
export const Route = createFileRoute("/company/")({
  head: () => ({
    meta: [
      { title: "Company Dashboard | C2C" },
      {
        name: "description",
        content: "Your hiring activity, candidates and opportunities, in one place.",
      },
      { property: "og:title", content: "Company Dashboard | C2C" },
      {
        property: "og:description",
        content: "Your hiring activity, candidates and opportunities, in one place.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <WorkspacePage
      role="company"
      title="Dashboard"
      description={"Your hiring activity, candidates and opportunities, in one place."}
      dashboard
    />
  ),
});
