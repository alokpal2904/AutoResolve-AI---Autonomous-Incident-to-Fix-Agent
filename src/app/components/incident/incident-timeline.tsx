import { motion } from "motion/react";
import { Clock, GitCommit, AlertTriangle, Search, Wrench, CheckCircle2 } from "lucide-react";
import { cn } from "../ui/utils";

interface TimelineEvent {
  time: string;
  event: string;
  type: "deployment" | "error" | "detection" | "analysis" | "fix" | "validation";
}

interface IncidentTimelineProps {
  timeline: TimelineEvent[];
}

const eventConfig = {
  deployment: {
    icon: GitCommit,
    color: "text-[#58a6ff]",
    bg: "bg-[#58a6ff]/10",
    border: "border-[#58a6ff]/20",
  },
  error: {
    icon: AlertTriangle,
    color: "text-[#f85149]",
    bg: "bg-[#f85149]/10",
    border: "border-[#f85149]/20",
  },
  detection: {
    icon: Search,
    color: "text-[#d29922]",
    bg: "bg-[#d29922]/10",
    border: "border-[#d29922]/20",
  },
  analysis: {
    icon: Search,
    color: "text-[#58a6ff]",
    bg: "bg-[#58a6ff]/10",
    border: "border-[#58a6ff]/20",
  },
  fix: {
    icon: Wrench,
    color: "text-[#58a6ff]",
    bg: "bg-[#58a6ff]/10",
    border: "border-[#58a6ff]/20",
  },
  validation: {
    icon: CheckCircle2,
    color: "text-[#3fb950]",
    bg: "bg-[#3fb950]/10",
    border: "border-[#3fb950]/20",
  },
};

export function IncidentTimeline({ timeline }: IncidentTimelineProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="bg-[#161b22] border border-[#30363d] rounded-lg overflow-hidden shadow-xl"
    >
      <div className="flex items-center gap-2 px-4 py-3 border-b border-[#30363d]">
        <Clock className="w-4 h-4 text-[#58a6ff]" />
        <h3 className="text-sm text-[#e6edf3]">Incident Timeline</h3>
      </div>

      <div className="p-6">
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-[#30363d]" />

          {/* Timeline Events */}
          <div className="space-y-4">
            {timeline.map((item, index) => {
              const config = eventConfig[item.type];
              const Icon = config.icon;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="relative flex items-start gap-4"
                >
                  {/* Icon */}
                  <div
                    className={cn(
                      "relative z-10 flex items-center justify-center w-8 h-8 rounded-full border-2",
                      config.bg,
                      config.border
                    )}
                  >
                    <Icon className={cn("w-4 h-4", config.color)} />
                  </div>

                  {/* Content */}
                  <div className="flex-1 pb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono text-[#7d8590]">{item.time}</span>
                      <span className={cn("text-sm", config.color)}>{item.event}</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
