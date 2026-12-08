import { createFileRoute } from "@tanstack/react-router";
import { WorkspacePage } from "@/components/c2c/workspace-page";
export const Route = createFileRoute("/company/notifications")({
  head: () => ({
    meta: [
      { title: "Notifications | C2C Company" },
      { name: "description", content: "Stay up to date with your hiring activity." },
      { property: "og:title", content: "Notifications | C2C Company" },
      { property: "og:description", content: "Stay up to date with your hiring activity." },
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
      title={"Notifications"}
      description={"Stay up to date with your hiring activity."}
    />
  );
}
