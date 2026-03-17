import { Sparkles, CheckCircle2, Clock, Code } from "lucide-react";
import { motion } from "motion/react";
import { Badge } from "../ui/badge";
import { cn } from "../ui/utils";

const fixSuggestions = [
  {
    id: "FIX-1847",
    title: "Add null check for session validation",
    status: "approved" as const,
    confidence: 94,
    affectedFiles: ["/app/services/auth/login.py"],
    estimatedTime: "2 min",
    impact: "Prevents NullPointerException in auth flow",
  },
  {
    id: "FIX-1846",
    title: "Implement connection pooling for database",
    status: "pending" as const,
    confidence: 88,
    affectedFiles: ["/app/utils/database.py", "/app/config/db.py"],
    estimatedTime: "5 min",
    impact: "Reduces database connection overhead by 60%",
  },
  {
    id: "FIX-1845",
    title: "Add retry logic for external API calls",
    status: "applied" as const,
    confidence: 91,
    affectedFiles: ["/app/services/payment/stripe.py"],
    estimatedTime: "3 min",
    impact: "Improves resilience for payment processing",
  },
  {
    id: "FIX-1844",
    title: "Optimize N+1 query in user dashboard",
    status: "approved" as const,
    confidence: 96,
    affectedFiles: ["/app/api/routes/dashboard.py"],
    estimatedTime: "4 min",
    impact: "Reduces endpoint response time from 2.3s to 0.4s",
  },
];

const statusColors = {
  pending: "bg-[#d29922]/10 text-[#d29922] border-[#d29922]/20",
  approved: "bg-[#58a6ff]/10 text-[#58a6ff] border-[#58a6ff]/20",
  applied: "bg-[#3fb950]/10 text-[#3fb950] border-[#3fb950]/20",
};

export function FixSuggestionsPage() {
  return (
    <div className="p-6 space-y-6 max-w-[1440px] mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl text-[#e6edf3] mb-1">Fix Suggestions</h1>
          <p className="text-sm text-[#7d8590]">
            AI-generated fixes ready for review and deployment
          </p>
        </div>
        <button className="px-4 py-2 bg-[#58a6ff] text-white rounded-lg hover:bg-[#1f6feb] transition-colors flex items-center gap-2">
          <Sparkles className="w-4 h-4" />
          Generate New Fixes
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#161b22] border border-[#30363d] rounded-lg p-4 shadow-xl"
        >
          <p className="text-xs text-[#7d8590] mb-1">Total Suggestions</p>
          <p className="text-2xl text-[#e6edf3]">24</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-[#161b22] border border-[#30363d] rounded-lg p-4 shadow-xl"
        >
          <p className="text-xs text-[#7d8590] mb-1">Pending Review</p>
          <p className="text-2xl text-[#d29922]">8</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-[#161b22] border border-[#30363d] rounded-lg p-4 shadow-xl"
        >
          <p className="text-xs text-[#7d8590] mb-1">Approved</p>
          <p className="text-2xl text-[#58a6ff]">11</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-[#161b22] border border-[#30363d] rounded-lg p-4 shadow-xl"
        >
          <p className="text-xs text-[#7d8590] mb-1">Applied</p>
          <p className="text-2xl text-[#3fb950]">5</p>
        </motion.div>
      </div>

      {/* Fix Suggestions List */}
      <div className="space-y-4">
        {fixSuggestions.map((fix, index) => (
          <motion.div
            key={fix.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + index * 0.1 }}
            className="bg-[#161b22] border border-[#30363d] rounded-lg p-6 shadow-xl hover:border-[#58a6ff]/50 transition-colors cursor-pointer"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-sm text-[#e6edf3]">{fix.title}</h3>
                  <Badge
                    variant="outline"
                    className={cn("px-2 py-0.5 text-xs", statusColors[fix.status])}
                  >
                    {fix.status}
                  </Badge>
                </div>
                <p className="text-xs text-[#7d8590]">Fix #{fix.id}</p>
              </div>
              <div className="flex items-center gap-2 px-3 py-1 bg-[#58a6ff]/10 border border-[#58a6ff]/20 rounded">
                <Sparkles className="w-3 h-3 text-[#58a6ff]" />
                <span className="text-xs text-[#58a6ff]">{fix.confidence}% confidence</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-6 mb-4">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#7d8590]" />
                <div>
                  <p className="text-xs text-[#7d8590]">Estimated Time</p>
                  <p className="text-sm text-[#e6edf3]">{fix.estimatedTime}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Code className="w-4 h-4 text-[#7d8590]" />
                <div>
                  <p className="text-xs text-[#7d8590]">Affected Files</p>
                  <p className="text-sm text-[#e6edf3]">{fix.affectedFiles.length}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#7d8590]" />
                <div>
                  <p className="text-xs text-[#7d8590]">Impact</p>
                  <p className="text-sm text-[#e6edf3]">High</p>
                </div>
              </div>
            </div>

            <div className="p-3 bg-[#0d1117] rounded border border-[#30363d]">
              <p className="text-xs text-[#7d8590]">{fix.impact}</p>
            </div>

            <div className="mt-4 flex items-center gap-2">
              <button className="px-3 py-1.5 bg-[#58a6ff] text-white text-xs rounded hover:bg-[#1f6feb] transition-colors">
                Review Fix
              </button>
              <button className="px-3 py-1.5 bg-[#21262d] text-[#e6edf3] text-xs rounded hover:bg-[#30363d] transition-colors">
                View Diff
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
