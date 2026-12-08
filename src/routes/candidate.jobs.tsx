import { createFileRoute } from "@tanstack/react-router";
import { WorkspacePage } from "@/components/c2c/workspace-page";
export const Route = createFileRoute("/candidate/jobs")({
  head: () => ({
    meta: [
      { title: "Find jobs | C2C Candidate" },
      { name: "description", content: "Discover opportunities that fit your next chapter." },
      { property: "og:title", content: "Find jobs | C2C Candidate" },
      { property: "og:description", content: "Discover opportunities that fit your next chapter." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  validateSearch: (search: Record<string, unknown>): { query?: string; location?: string } => ({
    ...(typeof search["query"] === "string" ? { query: search["query"] } : {}),
    ...(typeof search["location"] === "string" ? { location: search["location"] } : {}),
  }),
  component: Page,
});
function Page() {
  const search = Route.useSearch();
  return (
    <WorkspacePage
      role="candidate"
      title={"Find jobs"}
      description={"Discover opportunities that fit your next chapter."}
      initialQuery={search.query ?? ""}
      initialLocation={search.location ?? ""}
    />
  );
}
