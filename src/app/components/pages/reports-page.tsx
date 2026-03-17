import { FileText, Download, Calendar, TrendingUp } from "lucide-react";
import { motion } from "motion/react";

const reports = [
  {
    title: "Weekly Incident Summary",
    date: "March 8 - March 14, 2026",
    type: "Weekly",
    incidents: 58,
    resolved: 54,
    avgResolution: "42m",
  },
  {
    title: "Monthly Performance Report",
    date: "February 2026",
    type: "Monthly",
    incidents: 247,
    resolved: 234,
    avgResolution: "38m",
  },
  {
    title: "Code Quality Analysis",
    date: "March 14, 2026",
    type: "On-Demand",
    incidents: 12,
    resolved: 8,
    avgResolution: "35m",
  },
  {
    title: "Auto-Resolution Metrics",
    date: "Q1 2026",
    type: "Quarterly",
    incidents: 723,
    resolved: 698,
    avgResolution: "41m",
  },
];

export function ReportsPage() {
  return (
    <div className="p-6 space-y-6 max-w-[1440px] mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl text-[#e6edf3] mb-1">Reports</h1>
          <p className="text-sm text-[#7d8590]">
            Generated reports and analytics dashboards
          </p>
        </div>
        <button className="px-4 py-2 bg-[#58a6ff] text-white rounded-lg hover:bg-[#1f6feb] transition-colors flex items-center gap-2">
          <FileText className="w-4 h-4" />
          Generate Report
        </button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#161b22] border border-[#30363d] rounded-lg p-6 shadow-xl"
        >
          <p className="text-xs text-[#7d8590] mb-1">Total Reports</p>
          <p className="text-2xl text-[#e6edf3]">47</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-[#161b22] border border-[#30363d] rounded-lg p-6 shadow-xl"
        >
          <p className="text-xs text-[#7d8590] mb-1">This Month</p>
          <p className="text-2xl text-[#e6edf3]">12</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-[#161b22] border border-[#30363d] rounded-lg p-6 shadow-xl"
        >
          <p className="text-xs text-[#7d8590] mb-1">Auto-Generated</p>
          <p className="text-2xl text-[#e6edf3]">34</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-[#161b22] border border-[#30363d] rounded-lg p-6 shadow-xl"
        >
          <p className="text-xs text-[#7d8590] mb-1">Avg Download</p>
          <p className="text-2xl text-[#e6edf3]">8.4</p>
        </motion.div>
      </div>

      {/* Reports List */}
      <div className="grid grid-cols-2 gap-6">
        {reports.map((report, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + index * 0.1 }}
            className="bg-[#161b22] border border-[#30363d] rounded-lg p-6 shadow-xl hover:border-[#58a6ff]/50 transition-colors"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#58a6ff]/10 flex items-center justify-center flex-shrink-0">
                  <FileText className="w-5 h-5 text-[#58a6ff]" />
                </div>
                <div>
                  <h3 className="text-sm text-[#e6edf3] mb-1">{report.title}</h3>
                  <div className="flex items-center gap-2 text-xs text-[#7d8590]">
                    <Calendar className="w-3 h-3" />
                    <span>{report.date}</span>
                  </div>
                </div>
              </div>
              <span className="px-2 py-1 bg-[#58a6ff]/10 text-[#58a6ff] text-xs rounded border border-[#58a6ff]/20">
                {report.type}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-4 p-4 bg-[#0d1117] rounded border border-[#30363d]">
              <div>
                <p className="text-xs text-[#7d8590] mb-1">Incidents</p>
                <p className="text-lg text-[#e6edf3]">{report.incidents}</p>
              </div>
              <div>
                <p className="text-xs text-[#7d8590] mb-1">Resolved</p>
                <p className="text-lg text-[#3fb950]">{report.resolved}</p>
              </div>
              <div>
                <p className="text-xs text-[#7d8590] mb-1">Avg Time</p>
                <p className="text-lg text-[#e6edf3]">{report.avgResolution}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button className="flex-1 px-3 py-2 bg-[#58a6ff] text-white text-sm rounded hover:bg-[#1f6feb] transition-colors flex items-center justify-center gap-2">
                <Download className="w-4 h-4" />
                Download PDF
              </button>
              <button className="px-3 py-2 bg-[#21262d] text-[#e6edf3] text-sm rounded hover:bg-[#30363d] transition-colors">
                View
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Trending Insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="bg-[#161b22] border border-[#30363d] rounded-lg p-6 shadow-xl"
      >
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-4 h-4 text-[#3fb950]" />
          <h3 className="text-sm text-[#e6edf3]">Key Insights</h3>
        </div>
        <div className="space-y-3">
          <div className="p-3 bg-[#0d1117] rounded border border-[#30363d]">
            <p className="text-sm text-[#e6edf3] mb-1">Resolution Time Improvement</p>
            <p className="text-xs text-[#7d8590]">
              Average resolution time decreased by <span className="text-[#3fb950]">23%</span> this
              month
            </p>
          </div>
          <div className="p-3 bg-[#0d1117] rounded border border-[#30363d]">
            <p className="text-sm text-[#e6edf3] mb-1">Auto-Resolution Success Rate</p>
            <p className="text-xs text-[#7d8590]">
              <span className="text-[#3fb950]">94.2%</span> of incidents were automatically
              resolved
            </p>
          </div>
          <div className="p-3 bg-[#0d1117] rounded border border-[#30363d]">
            <p className="text-sm text-[#e6edf3] mb-1">Most Common Issue Type</p>
            <p className="text-xs text-[#7d8590]">
              Null pointer exceptions account for <span className="text-[#d29922]">34%</span> of
              incidents
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
