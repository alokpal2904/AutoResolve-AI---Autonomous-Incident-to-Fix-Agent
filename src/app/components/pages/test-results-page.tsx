import { FlaskConical, CheckCircle2, XCircle, Clock, TrendingUp } from "lucide-react";
import { motion } from "motion/react";
import { Progress } from "../ui/progress";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const testSuites = [
  {
    name: "Authentication Tests",
    total: 48,
    passed: 46,
    failed: 2,
    duration: "12.4s",
    coverage: 94,
  },
  {
    name: "Payment Processing Tests",
    total: 67,
    passed: 67,
    failed: 0,
    duration: "23.1s",
    coverage: 98,
  },
  {
    name: "User Dashboard Tests",
    total: 34,
    passed: 32,
    failed: 2,
    duration: "8.7s",
    coverage: 87,
  },
  {
    name: "API Integration Tests",
    total: 91,
    passed: 89,
    failed: 2,
    duration: "34.2s",
    coverage: 92,
  },
];

const pieData = [
  { name: "Passed", value: 234, color: "#3fb950" },
  { name: "Failed", value: 6, color: "#f85149" },
];

export function TestResultsPage() {
  const totalTests = testSuites.reduce((acc, suite) => acc + suite.total, 0);
  const totalPassed = testSuites.reduce((acc, suite) => acc + suite.passed, 0);
  const totalFailed = testSuites.reduce((acc, suite) => acc + suite.failed, 0);
  const passRate = Math.round((totalPassed / totalTests) * 100);

  return (
    <div className="p-6 space-y-6 max-w-[1440px] mx-auto">
      <div>
        <h1 className="text-2xl text-[#e6edf3] mb-1">Test Results</h1>
        <p className="text-sm text-[#7d8590]">
          Automated test execution and validation results
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#161b22] border border-[#30363d] rounded-lg p-6 shadow-xl"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-[#58a6ff]/10 flex items-center justify-center">
              <FlaskConical className="w-5 h-5 text-[#58a6ff]" />
            </div>
            <div>
              <p className="text-xs text-[#7d8590]">Total Tests</p>
              <p className="text-2xl text-[#e6edf3]">{totalTests}</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-[#161b22] border border-[#30363d] rounded-lg p-6 shadow-xl"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-[#3fb950]/10 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-[#3fb950]" />
            </div>
            <div>
              <p className="text-xs text-[#7d8590]">Passed</p>
              <p className="text-2xl text-[#e6edf3]">{totalPassed}</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-[#161b22] border border-[#30363d] rounded-lg p-6 shadow-xl"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-[#f85149]/10 flex items-center justify-center">
              <XCircle className="w-5 h-5 text-[#f85149]" />
            </div>
            <div>
              <p className="text-xs text-[#7d8590]">Failed</p>
              <p className="text-2xl text-[#e6edf3]">{totalFailed}</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-[#161b22] border border-[#30363d] rounded-lg p-6 shadow-xl"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-[#3fb950]/10 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-[#3fb950]" />
            </div>
            <div>
              <p className="text-xs text-[#7d8590]">Pass Rate</p>
              <p className="text-2xl text-[#e6edf3]">{passRate}%</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Chart and Summary */}
      <div className="grid grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-[#161b22] border border-[#30363d] rounded-lg p-6 shadow-xl"
        >
          <h3 className="text-sm text-[#e6edf3] mb-4">Test Distribution</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#161b22",
                  border: "1px solid #30363d",
                  borderRadius: "6px",
                  color: "#e6edf3",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex items-center justify-center gap-6 mt-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#3fb950]" />
              <span className="text-xs text-[#7d8590]">Passed</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#f85149]" />
              <span className="text-xs text-[#7d8590]">Failed</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="col-span-2 bg-[#161b22] border border-[#30363d] rounded-lg p-6 shadow-xl"
        >
          <h3 className="text-sm text-[#e6edf3] mb-4">Test Suites</h3>
          <div className="space-y-4">
            {testSuites.map((suite, index) => (
              <div key={index} className="p-4 bg-[#0d1117] rounded border border-[#30363d]">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-[#e6edf3]">{suite.name}</span>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-[#3fb950]" />
                      <span className="text-xs text-[#3fb950]">{suite.passed}</span>
                    </div>
                    {suite.failed > 0 && (
                      <div className="flex items-center gap-1">
                        <XCircle className="w-3 h-3 text-[#f85149]" />
                        <span className="text-xs text-[#f85149]">{suite.failed}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#7d8590]" />
                      <span className="text-xs text-[#7d8590]">{suite.duration}</span>
                    </div>
                  </div>
                </div>
                <Progress
                  value={(suite.passed / suite.total) * 100}
                  className="h-1 bg-[#21262d]"
                  indicatorClassName="bg-[#3fb950]"
                />
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}