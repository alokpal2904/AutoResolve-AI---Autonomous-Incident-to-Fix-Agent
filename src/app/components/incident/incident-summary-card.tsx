import { AlertCircle, Clock, Server, Users } from "lucide-react";
import { Badge } from "../ui/badge";
import { cn } from "../ui/utils";
import { motion } from "motion/react";

interface IncidentSummaryCardProps {
  incident: {
    id: string;
    severity: "P0" | "P1" | "P2";
    service: string;
    status: "Investigating" | "Fix Generated" | "Resolved";
    title: string;
    reportedAt: string;
    affectedUsers: number;
  };
}

const severityColors = {
  P0: "bg-[#f85149] text-white",
  P1: "bg-[#d29922] text-white",
  P2: "bg-[#58a6ff] text-white",
};

const statusColors = {
  Investigating: "bg-[#d29922]/10 text-[#d29922] border-[#d29922]/20",
  "Fix Generated": "bg-[#58a6ff]/10 text-[#58a6ff] border-[#58a6ff]/20",
  Resolved: "bg-[#3fb950]/10 text-[#3fb950] border-[#3fb950]/20",
};

export function IncidentSummaryCard({ incident }: IncidentSummaryCardProps) {
  const reportedDate = new Date(incident.reportedAt);
  const timeAgo = Math.floor((Date.now() - reportedDate.getTime()) / 1000 / 60);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-[#161b22] border border-[#30363d] rounded-lg p-6 shadow-xl"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h2 className="text-xl text-[#e6edf3]">{incident.title}</h2>
            <Badge className={cn("px-2 py-0.5", severityColors[incident.severity])}>
              {incident.severity}
            </Badge>
            <Badge
              variant="outline"
              className={cn("px-2 py-0.5", statusColors[incident.status])}
            >
              {incident.status}
            </Badge>
          </div>
          <p className="text-sm text-[#7d8590]">Incident #{incident.id}</p>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#21262d] flex items-center justify-center">
            <Server className="w-5 h-5 text-[#58a6ff]" />
          </div>
          <div>
            <p className="text-xs text-[#7d8590]">Service</p>
            <p className="text-sm text-[#e6edf3]">{incident.service}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#21262d] flex items-center justify-center">
            <Clock className="w-5 h-5 text-[#d29922]" />
          </div>
          <div>
            <p className="text-xs text-[#7d8590]">Reported</p>
            <p className="text-sm text-[#e6edf3]">{timeAgo} min ago</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#21262d] flex items-center justify-center">
            <Users className="w-5 h-5 text-[#f85149]" />
          </div>
          <div>
            <p className="text-xs text-[#7d8590]">Affected Users</p>
            <p className="text-sm text-[#e6edf3]">{incident.affectedUsers.toLocaleString()}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#21262d] flex items-center justify-center">
            <AlertCircle className="w-5 h-5 text-[#f85149]" />
          </div>
          <div>
            <p className="text-xs text-[#7d8590]">Impact</p>
            <p className="text-sm text-[#e6edf3]">Critical</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
