import { createFileRoute } from "@tanstack/react-router";
import { WorkspaceLayout } from "@/components/c2c/workspace-layout";
export const Route = createFileRoute("/candidate")({
  component: () => <WorkspaceLayout role="candidate" />,
});
