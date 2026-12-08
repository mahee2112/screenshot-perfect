import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, UserRound, Search, Send } from "lucide-react";
import { PublicLayout } from "@/components/c2c/public-layout";
import { Button } from "@/components/ui/button";
export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: "How C2C Works | Your career journey" },
      {
        name: "description",
        content:
          "Discover the Campus to Corporate journey: create your profile, find opportunities and connect with employers.",
      },
      { property: "og:title", content: "How Campus to Corporate Works" },
      { property: "og:description", content: "Your next chapter, one connection at a time." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HowItWorks,
});
function HowItWorks() {
  return (
    <PublicLayout>
      <section className="page-width py-16 min-h-[600px]">
        <p className="eyebrow">The C2C journey</p>
        <h1 className="hero-title mt-5">
          Your next chapter.
          <br />
          <span className="text-primary">One step at a time.</span>
        </h1>
        <div className="grid md:grid-cols-3 gap-10 mt-12">
          {[
            {
              icon: UserRound,
              step: "01",
              title: "Tell your story",
              text: "Build a profile around your education, skills and experience, and add your resume.",
            },
            {
              icon: Search,
              step: "02",
              title: "Find your opportunity",
              text: "Explore jobs by your interests and preferred location. Save the opportunities that feel right.",
            },
            {
              icon: Send,
              step: "03",
              title: "Make a connection",
              text: "Apply to opportunities and follow your progress, or connect through a company invitation.",
            },
          ].map((item) => (
            <div className="border-t border-border pt-6" key={item.step}>
              <div className="flex items-center justify-between">
                <span className="icon-tile">
                  <item.icon />
                </span>
                <span className="text-sm text-muted-foreground">{item.step}</span>
              </div>
              <h2 className="font-semibold mt-5">{item.title}</h2>
              <p className="text-sm text-muted-foreground leading-7 mt-3">{item.text}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-3 mt-10">
          <Button asChild>
            <Link to="/candidate/register">
              Join as a candidate <ArrowRight />
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/company/register">
              Join as an employer <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
    </PublicLayout>
  );
}
