import { createFileRoute } from "@tanstack/react-router";
import { WorkspacePage } from "@/components/c2c/workspace-page";
export const Route = createFileRoute("/candidate/profile")({
  head: () => ({
    meta: [
      { title: "My profile | C2C Candidate" },
      {
        name: "description",
        content: "Your education, experience, skills and preferred locations.",
      },
      { property: "og:title", content: "My profile | C2C Candidate" },
      {
        property: "og:description",
        content: "Your education, experience, skills and preferred locations.",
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
      role="candidate"
      title={"My profile"}
      description={"Your education, experience, skills and preferred locations."}
    />
  );
}
