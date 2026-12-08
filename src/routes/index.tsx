import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  Check,
  Code2,
  GraduationCap,
  HeartPulse,
  LineChart,
  MapPin,
  Megaphone,
  Palette,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { PublicLayout } from "@/components/c2c/public-layout";
import careerPhoto from "@/assets/c2c-careers.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Campus to Corporate | Your next chapter starts here" },
      {
        name: "description",
        content:
          "Discover your next career opportunity with C2C. Connecting students, graduates and experienced professionals with ambitious employers.",
      },
      { property: "og:title", content: "Campus to Corporate | Your next chapter starts here" },
      {
        property: "og:description",
        content:
          "A world of opportunity for candidates. A new way to connect with talent for employers.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(careerPhoto.url.startsWith("https://")
        ? [
            { property: "og:image", content: careerPhoto.url },
            { name: "twitter:image", content: careerPhoto.url },
          ]
        : []),
    ],
  }),
  component: HomePage,
});
const categories = [
  {
    name: "Technology & IT",
    description: "Build what comes next",
    icon: Code2,
    query: "Technology",
  },
  {
    name: "Business & Finance",
    description: "Make your impact count",
    icon: LineChart,
    query: "Finance",
  },
  {
    name: "Marketing & Sales",
    description: "Bring bold ideas to life",
    icon: Megaphone,
    query: "Marketing",
  },
  {
    name: "Design & Creative",
    description: "Turn imagination into impact",
    icon: Palette,
    query: "Design",
  },
  {
    name: "Healthcare",
    description: "Make a meaningful difference",
    icon: HeartPulse,
    query: "Healthcare",
  },
  {
    name: "Engineering",
    description: "Solve tomorrow’s challenges",
    icon: Building2,
    query: "Engineering",
  },
];
function HomePage() {
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");
  const navigate = useNavigate();
  return (
    <PublicLayout>
      <section className="hero">
        <img
          className="hero-photo"
          src={careerPhoto.url}
          alt="Young professionals working together in a bright modern office"
          fetchPriority="high"
        />
        <div className="page-width hero-inner">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            Big ambitions. Real possibilities.
          </div>
          <h1 className="hero-title">
            Campus to Corporate.
            <br />
            <span className="text-primary">Your next chapter.</span>
          </h1>
          <p className="hero-description">
            From your first step to your next big leap. Connect with opportunities that match your
            skills, your ambition, and your future.
          </p>
          <form
            className="hero-search"
            onSubmit={(event) => {
              event.preventDefault();
              void navigate({ to: "/candidate/jobs", search: { query, location } });
            }}
          >
            <label className="search-field">
              <Search size={19} className="shrink-0" />
              <input
                aria-label="Job title, keyword or company"
                placeholder="Job title, keyword or company"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <label className="search-field location">
              <MapPin size={18} className="shrink-0" />
              <input
                aria-label="City or location"
                placeholder="City or location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </label>
            <Button type="submit" className="h-11 px-5">
              Find jobs <ArrowRight />
            </Button>
          </form>
          <p className="text-[11px] text-muted-foreground mt-3">
            <strong className="font-medium text-foreground">Popular searches:</strong>{" "}
            <Link
              to="/candidate/jobs"
              search={{ query: "Software engineer" }}
              className="hover:text-primary"
            >
              Software engineer
            </Link>
            <span className="mx-2">·</span>
            <Link
              to="/candidate/jobs"
              search={{ query: "Marketing" }}
              className="hover:text-primary"
            >
              Marketing
            </Link>
            <span className="mx-2">·</span>
            <Link
              to="/candidate/jobs"
              search={{ query: "Internship" }}
              className="hover:text-primary"
            >
              Internships
            </Link>
          </p>
          <div className="hero-footnote">
            <span>
              <Check />
              For freshers & experienced talent
            </span>
            <span>
              <Check />
              Opportunities closer to you
            </span>
          </div>
        </div>
        <div className="photo-label">
          <span className="icon-tile">
            <Sparkles size={20} />
          </span>
          <div>
            <p className="text-xs font-semibold">Great careers start with a connection.</p>
            <p className="text-[11px] text-muted-foreground mt-1">Let’s make yours happen.</p>
          </div>
        </div>
      </section>
      <section className="promise-band">
        <div className="page-width grid grid-cols-1 sm:grid-cols-3 gap-7 sm:gap-10">
          {[
            {
              icon: GraduationCap,
              title: "From campus to career",
              text: "For fresh graduates & seasoned professionals",
            },
            {
              icon: MapPin,
              title: "Find your place",
              text: "Discover opportunities where you want to be",
            },
            {
              icon: ShieldCheck,
              title: "Meaningful connections",
              text: "Connect with employers, not just job listings",
            },
          ].map((item) => (
            <div className="promise-item" key={item.title}>
              <span className="icon-tile">
                <item.icon size={21} strokeWidth={1.6} />
              </span>
              <div>
                <h2 className="text-[13px] font-semibold">{item.title}</h2>
                <p className="mt-1 text-[11px] text-muted-foreground">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="page-width py-14">
        <div className="flex flex-wrap justify-between items-end gap-5 mb-8">
          <div>
            <p className="eyebrow mb-3">Find your direction</p>
            <h2 className="section-heading">Big opportunities. Every industry.</h2>
            <p className="text-sm text-muted-foreground mt-3">
              Whatever your passion, there’s a place for you.
            </p>
          </div>
          <Button variant="ghost" asChild>
            <Link to="/candidate/jobs">
              Explore all jobs <ArrowUpRight />
            </Link>
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((category) => (
            <Link
              className="category-card group"
              to="/candidate/jobs"
              search={{ query: category.query }}
              key={category.name}
            >
              <div className="flex items-center justify-between">
                <span className="icon-tile">
                  <category.icon size={23} strokeWidth={1.7} />
                </span>
                <ArrowUpRight
                  size={18}
                  className="text-muted-foreground group-hover:text-primary"
                />
              </div>
              <h3 className="font-semibold text-sm mt-5">{category.name}</h3>
              <p className="text-xs text-muted-foreground mt-2">{category.description}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="role-band">
        <div className="page-width grid md:grid-cols-2 gap-9 md:gap-14 py-12">
          <div>
            <div className="flex items-center gap-2 text-primary text-xs font-medium">
              <Users size={17} />
              FOR CANDIDATES
            </div>
            <h2 className="section-heading mt-4">Your ambition deserves a chance.</h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground max-w-md">
              A fresh graduate or ready for your next move? Find a career that fits who you are and
              where you want to go.
            </p>
            <Button asChild className="mt-6">
              <Link to="/candidate/register">
                Start your journey <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="md:border-l md:border-border md:pl-14">
            <div className="flex items-center gap-2 text-brand-teal text-xs font-medium">
              <BriefcaseBusiness size={17} />
              FOR EMPLOYERS
            </div>
            <h2 className="section-heading mt-4">Your next great hire is out there.</h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground max-w-md">
              Connect with people who bring fresh perspectives, the right skills, and the drive to
              grow with your business.
            </p>
            <Button variant="outline" asChild className="mt-6">
              <Link to="/company/register">
                Find your next hire <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
