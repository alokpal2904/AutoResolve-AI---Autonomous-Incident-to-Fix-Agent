import { Code2, TrendingDown, TrendingUp, AlertTriangle } from "lucide-react";
import { motion } from "motion/react";
import { Progress } from "../ui/progress";

const codeIssues = [
  {
    file: "/app/services/auth/login.py",
    issue: "Missing null check on session object",
    severity: "high",
    line: 42,
  },
  {
    file: "/app/api/routes/payment.py",
    issue: "Potential race condition in transaction handler",
    severity: "medium",
    line: 156,
  },
  {
    file: "/app/utils/cache.py",
    issue: "Inefficient database query in hot path",
    severity: "low",
    line: 89,
  },
  {
    file: "/app/services/notification/email.py",
    issue: "Uncaught exception in async handler",
    severity: "high",
    line: 203,
  },
];

const codeMetrics = [
  { name: "Code Quality", score: 87, trend: "up" },
  { name: "Test Coverage", score: 92, trend: "up" },
  { name: "Technical Debt", score: 34, trend: "down" },
  { name: "Complexity", score: 68, trend: "neutral" },
];

export function CodeAnalysisPage() {
  return (
    <div className="p-6 space-y-6 max-w-[1440px] mx-auto">
      <div>
        <h1 className="text-2xl text-[#e6edf3] mb-1">Code Analysis</h1>
        <p className="text-sm text-[#7d8590]">
          AI-powered static analysis and code quality insights
        </p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-4 gap-6">
        {codeMetrics.map((metric, index) => (
          <motion.div
            key={metric.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-[#161b22] border border-[#30363d] rounded-lg p-6 shadow-xl"
          >
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs text-[#7d8590]">{metric.name}</p>
              {metric.trend === "up" ? (
                <TrendingUp className="w-4 h-4 text-[#3fb950]" />
              ) : metric.trend === "down" ? (
                <TrendingDown className="w-4 h-4 text-[#f85149]" />
              ) : null}
            </div>
            <p className="text-2xl text-[#e6edf3] mb-2">{metric.score}%</p>
            <Progress 
              value={metric.score} 
              className="h-1 bg-[#21262d]"
              indicatorClassName="bg-[#58a6ff]"
            />
          </motion.div>
        ))}
      </div>

      {/* Issues */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-[#161b22] border border-[#30363d] rounded-lg shadow-xl"
      >
        <div className="flex items-center gap-2 px-6 py-4 border-b border-[#30363d]">
          <Code2 className="w-4 h-4 text-[#58a6ff]" />
          <h3 className="text-sm text-[#e6edf3]">Detected Issues</h3>
        </div>

        <div className="divide-y divide-[#30363d]">
          {codeIssues.map((issue, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              className="p-6 hover:bg-[#0d1117] transition-colors cursor-pointer"
            >
              <div className="flex items-start gap-4">
                <AlertTriangle
                  className={`w-5 h-5 flex-shrink-0 ${
                    issue.severity === "high"
                      ? "text-[#f85149]"
                      : issue.severity === "medium"
                      ? "text-[#d29922]"
                      : "text-[#58a6ff]"
                  }`}
                />
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <p className="text-sm text-[#e6edf3]">{issue.issue}</p>
                    <span
                      className={`px-2 py-0.5 text-xs rounded ${
                        issue.severity === "high"
                          ? "bg-[#f85149]/10 text-[#f85149] border border-[#f85149]/20"
                          : issue.severity === "medium"
                          ? "bg-[#d29922]/10 text-[#d29922] border border-[#d29922]/20"
                          : "bg-[#58a6ff]/10 text-[#58a6ff] border border-[#58a6ff]/20"
                      }`}
                    >
                      {issue.severity}
                    </span>
                  </div>
                  <p className="text-xs text-[#7d8590] font-mono">
                    {issue.file}:{issue.line}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}