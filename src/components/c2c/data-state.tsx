import { CloudOff, LoaderCircle, SearchX, TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
export function DataState({
  state = "disconnected",
  title,
  onRetry,
}: {
  state?: "loading" | "error" | "empty" | "disconnected";
  title?: string;
  onRetry?: () => void;
}) {
  const Icon =
    state === "loading"
      ? LoaderCircle
      : state === "error"
        ? TriangleAlert
        : state === "empty"
          ? SearchX
          : CloudOff;
  const heading =
    title ??
    (state === "loading"
      ? "Loading…"
      : state === "error"
        ? "Unable to load information"
        : state === "empty"
          ? "Nothing here yet"
          : "Your workspace is ready for connection");
  return (
    <div className="empty-panel" role={state === "error" ? "alert" : "status"}>
      <span className="icon-tile mb-5">
        <Icon size={22} className={state === "loading" ? "animate-spin" : ""} />
      </span>
      <h3 className="text-base font-semibold">{heading}</h3>
      <p className="mt-2 text-sm text-muted-foreground max-w-md leading-relaxed">
        {state === "disconnected"
          ? "Connect the recruitment API and sign in to see your information here."
          : state === "error"
            ? "Please try again in a moment."
            : state === "empty"
              ? "New information will appear here when it is available."
              : "Please wait while we retrieve your information."}
      </p>
      {onRetry && state === "error" && (
        <Button variant="outline" className="mt-5" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  );
}
