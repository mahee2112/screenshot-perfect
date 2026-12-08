import { createFileRoute } from "@tanstack/react-router";
import { WorkspacePage } from "@/components/c2c/workspace-page";
export const Route = createFileRoute("/company/invitations")({
  head: () => ({
    meta: [
      { title: "Invitations | C2C Company" },
      { name: "description", content: "Track the invitations you send to candidates." },
      { property: "og:title", content: "Invitations | C2C Company" },
      { property: "og:description", content: "Track the invitations you send to candidates." },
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
      title={"Invitations"}
      description={"Track the invitations you send to candidates."}
    />
  );
}
