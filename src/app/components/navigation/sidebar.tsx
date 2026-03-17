import { Link, useLocation } from "react-router";
import {
  LayoutDashboard,
  AlertCircle,
  Code2,
  Sparkles,
  FlaskConical,
  FileText,
  Settings,
} from "lucide-react";
import { cn } from "../ui/utils";

const navItems = [
  { path: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { path: "/dashboard/incidents", label: "Incidents", icon: AlertCircle },
  { path: "/dashboard/code-analysis", label: "Code Analysis", icon: Code2 },
  { path: "/dashboard/fix-suggestions", label: "Fix Suggestions", icon: Sparkles },
  { path: "/dashboard/test-results", label: "Test Results", icon: FlaskConical },
  { path: "/dashboard/reports", label: "Reports", icon: FileText },
  { path: "/dashboard/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <aside className="w-64 bg-[#010409] border-r border-[#30363d] flex flex-col">
      <div className="p-6 border-b border-[#30363d]">
        <div className="flex items-center gap-2">
          <div className="w-12 h-12 rounded-lg flex items-center justify-center">
            <img src="/DevGuardianLogo.png" alt="DevGuardian Logo" className="w-full h-full object-contain" />
          </div>
          <div>
            <h1 className="font-semibold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]">DevGuardian</h1>
            <p className="text-xs text-[#7d8590]">Incident Investigation</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors",
                isActive
                  ? "bg-[#1f6feb]/10 text-[#58a6ff]"
                  : "text-[#7d8590] hover:text-[#e6edf3] hover:bg-[#161b22]"
              )}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-[#30363d]">
        <div className="px-3 py-2 rounded-lg bg-[#161b22] border border-[#30363d]">
          <div className="text-xs text-[#7d8590] mb-1">System Status</div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#3fb950] animate-pulse" />
            <span className="text-sm text-[#e6edf3]">All Systems Operational</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
