import { createFileRoute } from "@tanstack/react-router";
import { AuthEntry } from "@/components/c2c/auth-entry";
export const Route = createFileRoute("/company_/login")({
  head: () => ({
    meta: [
      { title: "Company Login | C2C" },
      { name: "description", content: "Access your C2C company account." },
      { property: "og:title", content: "Company Login | C2C" },
      { property: "og:description", content: "Access your C2C company account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <AuthEntry role="company" register={false} />,
});
