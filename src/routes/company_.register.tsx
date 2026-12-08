import { createFileRoute } from "@tanstack/react-router";
import { AuthEntry } from "@/components/c2c/auth-entry";
export const Route = createFileRoute("/company_/register")({
  head: () => ({
    meta: [
      { title: "Company Registration | C2C" },
      { name: "description", content: "Join Campus to Corporate as a company." },
      { property: "og:title", content: "Company Registration | C2C" },
      { property: "og:description", content: "Join Campus to Corporate as a company." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <AuthEntry role="company" register={true} />,
});
