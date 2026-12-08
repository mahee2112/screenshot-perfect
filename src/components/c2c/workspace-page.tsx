import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BriefcaseBusiness,
  CloudOff,
  Search,
  MapPin,
  Filter,
  UserRound,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { DataState } from "./data-state";
import { workspaceConfig, type WorkspaceRole } from "./workspace-config";

export function WorkspacePage({
  role,
  title,
  description,
  dashboard = false,
  initialQuery = "",
  initialLocation = "",
}: {
  role: WorkspaceRole;
  title: string;
  description: string;
  dashboard?: boolean;
  initialQuery?: string;
  initialLocation?: string;
}) {
  const config = workspaceConfig[role];
  const [query, setQuery] = useState(initialQuery);
  const [location, setLocation] = useState(initialLocation);
  const isSearch =
    title === "Find jobs" || title === "Search candidates" || title === "Nearby jobs";
  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-5 mb-7">
        <div>
          <p className="eyebrow mb-3">{config.label} workspace</p>
          <h1 className="section-heading">
            {dashboard
              ? role === "candidate"
                ? "Your next chapter starts here."
                : role === "company"
                  ? "Build your next great team."
                  : "Platform overview"
              : title}
          </h1>
          <p className="text-sm text-muted-foreground mt-2">{description}</p>
        </div>
        {dashboard && role !== "admin" && (
          <Button asChild>
            <Link to={role === "company" ? "/company/post-job" : "/candidate/jobs"}>
              {role === "company" ? "Post a job" : "Explore jobs"}
              <ArrowRight />
            </Link>
          </Button>
        )}
      </div>
      <div className="connection-notice">
        <CloudOff size={19} className="shrink-0 text-primary" />
        <p>
          <strong className="text-foreground font-medium">API connection pending.</strong> This is a
          workspace preview. No account data is loaded or saved.
        </p>
      </div>
      {dashboard ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mt-7">
            {config.metrics.map((metric, index) => (
              <div className="metric" key={metric}>
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-muted-foreground">{metric}</p>
                  {index % 2 === 0 ? (
                    <BriefcaseBusiness size={17} className="text-primary" />
                  ) : (
                    <UserRound size={17} className="text-brand-teal" />
                  )}
                </div>
                <p className="text-3xl mt-4 font-semibold">—</p>
                <p className="text-[11px] text-muted-foreground mt-2">Awaiting connected data</p>
              </div>
            ))}
          </div>
          <section className="mt-9">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-semibold">
                {role === "candidate"
                  ? "Opportunities for you"
                  : role === "company"
                    ? "Recent applications"
                    : "Platform activity"}
              </h2>
              <Link
                className="text-xs font-medium text-primary flex items-center gap-2"
                to={
                  role === "candidate"
                    ? "/candidate/jobs"
                    : role === "company"
                      ? "/company/applications"
                      : "/admin/applications"
                }
              >
                View all <ArrowRight size={14} />
              </Link>
            </div>
            <DataState />
          </section>
          <div className="mt-7 flex flex-wrap gap-3">
            {config.nav.slice(1, 4).map((item) => (
              <Button asChild variant="outline" key={item.to}>
                <Link to={item.to}>
                  <item.icon />
                  {item.label}
                </Link>
              </Button>
            ))}
          </div>
        </>
      ) : (
        <section className="mt-7">
          {isSearch && (
            <form className="flex flex-wrap gap-3 pb-6" onSubmit={(e) => e.preventDefault()}>
              <label className="flex items-center gap-3 border border-border bg-background rounded-md px-4 py-3 flex-1 min-w-48">
                <Search size={17} className="text-muted-foreground" />
                <input
                  className="bg-transparent outline-none text-sm w-full"
                  aria-label={
                    role === "company" ? "Candidate skills or name" : "Job title or keyword"
                  }
                  placeholder={
                    role === "company"
                      ? "Skills or candidate name"
                      : "Job title, keyword or company"
                  }
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </label>
              <label className="flex items-center gap-3 border border-border bg-background rounded-md px-4 py-3 flex-1 min-w-40">
                <MapPin size={17} className="text-muted-foreground" />
                <input
                  className="bg-transparent outline-none text-sm w-full"
                  aria-label="Location"
                  placeholder="City or location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </label>
              <Button
                variant="outline"
                disabled
                title="Filters will be available when the API is connected"
              >
                <Filter />
                Filters
              </Button>
              <Button disabled>
                <Search />
                Search
              </Button>
            </form>
          )}
          <DataState title={`${title} will appear here`} />
        </section>
      )}
    </>
  );
}
