import { FlaskConical, CheckCircle2, XCircle } from "lucide-react";
import { Progress } from "../ui/progress";
import { motion } from "motion/react";

interface TestValidationPanelProps {
  tests: {
    before: Array<{ name: string; status: "passed" | "failed" }>;
    after: Array<{ name: string; status: "passed" | "failed" }>;
    coverage: {
      before: number;
      after: number;
    };
  };
}

export function TestValidationPanel({ tests }: TestValidationPanelProps) {
  const passedBefore = tests.before.filter((t) => t.status === "passed").length;
  const passedAfter = tests.after.filter((t) => t.status === "passed").length;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3 }}
      className="bg-[#161b22] border border-[#30363d] rounded-lg overflow-hidden shadow-xl"
    >
      <div className="flex items-center gap-2 px-4 py-3 border-b border-[#30363d]">
        <FlaskConical className="w-4 h-4 text-[#58a6ff]" />
        <h3 className="text-sm text-[#e6edf3]">Test Validation</h3>
      </div>

      <div className="p-6 space-y-6">
        {/* Coverage Progress */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-[#7d8590]">Test Coverage</span>
            <span className="text-sm text-[#3fb950]">
              {tests.coverage.before}% → {tests.coverage.after}%
            </span>
          </div>
          <Progress 
            value={tests.coverage.after} 
            className="h-2 bg-[#21262d]"
            indicatorClassName="bg-[#3fb950]"
          />
        </div>

        {/* Tests Before Fix */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm text-[#e6edf3]">Before Fix</h4>
            <span className="text-xs text-[#f85149]">
              {passedBefore}/{tests.before.length} Passed
            </span>
          </div>
          <div className="space-y-2">
            {tests.before.map((test, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.05 }}
                className="flex items-center gap-2 p-2 rounded bg-[#0d1117]"
              >
                {test.status === "passed" ? (
                  <CheckCircle2 className="w-4 h-4 text-[#3fb950] flex-shrink-0" />
                ) : (
                  <XCircle className="w-4 h-4 text-[#f85149] flex-shrink-0" />
                )}
                <span
                  className={`text-xs font-mono ${
                    test.status === "passed" ? "text-[#7d8590]" : "text-[#f85149]"
                  }`}
                >
                  {test.name}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Tests After Fix */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm text-[#e6edf3]">After Fix</h4>
            <span className="text-xs text-[#3fb950]">
              {passedAfter}/{tests.after.length} Passed
            </span>
          </div>
          <div className="space-y-2">
            {tests.after.map((test, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.05 }}
                className="flex items-center gap-2 p-2 rounded bg-[#0d1117]"
              >
                {test.status === "passed" ? (
                  <CheckCircle2 className="w-4 h-4 text-[#3fb950] flex-shrink-0" />
                ) : (
                  <XCircle className="w-4 h-4 text-[#f85149] flex-shrink-0" />
                )}
                <span
                  className={`text-xs font-mono ${
                    test.status === "passed" ? "text-[#3fb950]" : "text-[#f85149]"
                  }`}
                >
                  {test.name}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Summary */}
        <div className="pt-4 border-t border-[#30363d]">
          <div className="flex items-center gap-2 p-3 bg-[#3fb950]/10 border border-[#3fb950]/20 rounded">
            <CheckCircle2 className="w-5 h-5 text-[#3fb950]" />
            <div className="flex-1">
              <p className="text-sm text-[#3fb950]">All tests passing</p>
              <p className="text-xs text-[#7d8590]">
                Coverage improved by {tests.coverage.after - tests.coverage.before}%
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}