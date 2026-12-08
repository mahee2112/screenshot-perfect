import { Link, Outlet, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Bell, ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Brand } from "./brand";
import { workspaceConfig, type WorkspaceRole } from "./workspace-config";

export function WorkspaceLayout({ role }: { role: WorkspaceRole }) {
  const config = workspaceConfig[role];
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  return (
    <div className="workspace">
      <aside className={`workspace-sidebar ${open ? "open" : ""}`}>
        <div className="flex items-center justify-between px-2">
          <Brand />
          <Button
            size="icon"
            variant="ghost"
            className="mobile-only"
            aria-label="Close workspace menu"
            onClick={() => setOpen(false)}
          >
            <X />
          </Button>
        </div>
        <div className="mt-9 mb-5 px-3">
          <p className="text-[10px] font-semibold uppercase text-muted-foreground">
            {config.label} workspace
          </p>
        </div>
        <nav aria-label={`${config.label} navigation`} className="flex-1">
          {config.nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="workspace-link"
              activeProps={{ className: "workspace-link active" }}
              activeOptions={{ exact: true }}
              onClick={() => setOpen(false)}
            >
              <item.icon size={17} />
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="border-t border-border pt-5">
          <Link to="/" className="workspace-link">
            <ArrowLeft size={16} />
            Back to C2C
          </Link>
          <p className="px-3 pt-3 text-[11px] text-muted-foreground">
            Workspace preview · Not signed in
          </p>
        </div>
      </aside>
      <div className="min-w-0">
        <header className="workspace-header">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              className="mobile-only"
              aria-label="Open workspace menu"
              onClick={() => setOpen(true)}
            >
              <Menu />
            </Button>
            <span className="text-sm font-medium">{config.subtitle}</span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              to={
                role === "admin"
                  ? "/admin/reports"
                  : role === "company"
                    ? "/company/notifications"
                    : "/candidate/notifications"
              }
              className="text-muted-foreground"
              aria-label={role === "admin" ? "Reports" : "Notifications"}
            >
              <Bell size={19} />
            </Link>
            <select
              aria-label="Switch workspace"
              className="bg-secondary border border-border rounded-md text-xs p-2"
              value={role}
              onChange={(event) => {
                const next = event.target.value;
                if (next === "candidate" || next === "company" || next === "admin")
                  void navigate({
                    to:
                      next === "candidate"
                        ? "/candidate"
                        : next === "company"
                          ? "/company"
                          : "/admin",
                  });
              }}
            >
              <option value="candidate">Candidate preview</option>
              <option value="company">Company preview</option>
              <option value="admin">Admin preview</option>
            </select>
            <ChevronDown className="hidden" />
          </div>
        </header>
        <main className="workspace-main">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
