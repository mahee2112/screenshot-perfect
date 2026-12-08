import { createFileRoute } from "@tanstack/react-router";
import { WorkspacePage } from "@/components/c2c/workspace-page";
export const Route = createFileRoute("/candidate/notifications")({
  head: () => ({
    meta: [
      { title: "Notifications | C2C Candidate" },
      { name: "description", content: "Stay up to date on your career journey." },
      { property: "og:title", content: "Notifications | C2C Candidate" },
      { property: "og:description", content: "Stay up to date on your career journey." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});
function Page() {
  return (
    <WorkspacePage
      role="candidate"
      title={"Notifications"}
      description={"Stay up to date on your career journey."}
    />
  );
}
