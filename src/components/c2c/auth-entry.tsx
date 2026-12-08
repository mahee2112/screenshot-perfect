import { Link } from "@tanstack/react-router";
import { ArrowRight, Building2, CloudOff, GraduationCap } from "lucide-react";
import { PublicLayout } from "./public-layout";
import { Button } from "@/components/ui/button";
export function AuthEntry({
  role,
  register,
}: {
  role: "candidate" | "company";
  register: boolean;
}) {
  const isCandidate = role === "candidate";
  return (
    <PublicLayout>
      <section className="page-width py-20 min-h-[560px] grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="icon-tile mb-6">{isCandidate ? <GraduationCap /> : <Building2 />}</span>
          <p className="eyebrow">{isCandidate ? "For candidates" : "For employers"}</p>
          <h1 className="section-heading mt-5">
            {register
              ? isCandidate
                ? "Your next chapter starts with C2C."
                : "Find the people who move you forward."
              : "Welcome back to C2C."}
          </h1>
          <p className="mt-5 text-muted-foreground text-sm leading-7 max-w-md">
            {isCandidate
              ? "A place for students, graduates and experienced professionals to discover their next opportunity."
              : "Connect with ambitious candidates and build your next great team."}
          </p>
        </div>
        <div className="border border-border rounded-lg p-8">
          <h2 className="text-xl font-semibold">
            {register ? "Create your account" : "Log in"} · {isCandidate ? "Candidate" : "Company"}
          </h2>
          <div className="flex gap-3 mt-6 text-sm text-muted-foreground">
            <CloudOff size={22} className="shrink-0 text-primary" />
            <p className="leading-6">
              {register ? "Registration" : "Sign-in"} is not connected yet. Account access will be
              available once the FastAPI backend is connected.
            </p>
          </div>
          <Button asChild className="mt-7">
            <Link to={isCandidate ? "/candidate" : "/company"}>
              Preview {isCandidate ? "candidate" : "company"} workspace <ArrowRight />
            </Link>
          </Button>
          <p className="text-xs text-muted-foreground mt-6">
            {isCandidate ? "Hiring for your company?" : "Looking for a job?"}{" "}
            <Link
              className="text-primary font-medium"
              to={isCandidate ? "/company/register" : "/candidate/register"}
            >
              {isCandidate ? "Join as an employer" : "Join as a candidate"}
            </Link>
          </p>
        </div>
      </section>
    </PublicLayout>
  );
}
