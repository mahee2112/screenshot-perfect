import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, GraduationCap, Building2, Users } from "lucide-react";
import { PublicLayout } from "@/components/c2c/public-layout";
import { Button } from "@/components/ui/button";
export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Campus to Corporate | Connecting ambition with opportunity" },
      {
        name: "description",
        content:
          "C2C brings students, job seekers and employers together to create meaningful career connections.",
      },
      { property: "og:title", content: "About Campus to Corporate" },
      {
        property: "og:description",
        content: "Connecting ambition with opportunity, from campus to your next career chapter.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});
function AboutPage() {
  return (
    <PublicLayout>
      <section className="page-width py-16">
        <p className="eyebrow">Our purpose</p>
        <h1 className="hero-title mt-5">Campus to Corporate</h1>
        <p className="text-xl text-muted-foreground max-w-2xl leading-8 mt-6">
          Bridging the space between where you are and where you want to be.
        </p>
        <p className="text-sm leading-7 text-muted-foreground max-w-2xl mt-6">
          A great career can begin on campus, or at any stage of life. C2C brings students,
          graduates and experienced professionals together with companies looking for their next
          great hire.
        </p>
        <div className="grid md:grid-cols-3 gap-8 mt-12 py-9 border-y border-border">
          {[
            {
              icon: GraduationCap,
              title: "For every starting point",
              text: "Students, graduates and experienced job seekers all have a place here.",
            },
            {
              icon: Building2,
              title: "For growing companies",
              text: "A dedicated workspace to connect hiring teams with the right talent.",
            },
            {
              icon: Users,
              title: "For meaningful progress",
              text: "Careers grow through the right opportunities and the right connections.",
            },
          ].map((item) => (
            <div key={item.title}>
              <span className="icon-tile">
                <item.icon />
              </span>
              <h2 className="font-semibold mt-5">{item.title}</h2>
              <p className="text-sm text-muted-foreground leading-7 mt-2">{item.text}</p>
            </div>
          ))}
        </div>
        <Button asChild className="mt-9">
          <Link to="/candidate/register">
            Start your next chapter <ArrowRight />
          </Link>
        </Button>
      </section>
    </PublicLayout>
  );
}
