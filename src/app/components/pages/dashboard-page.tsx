import { Activity, AlertCircle, CheckCircle2, Clock, Server } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";
import { motion } from "motion/react";
import { incidentsList } from "../../data/mock-data";
import { Badge } from "../ui/badge";
import { cn } from "../ui/utils";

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

const incidentData = [
  { day: "Mon", incidents: 12 },
  { day: "Tue", incidents: 8 },
  { day: "Wed", incidents: 15 },
  { day: "Thu", incidents: 6 },
  { day: "Fri", incidents: 10 },
  { day: "Sat", incidents: 4 },
  { day: "Sun", incidents: 3 },
];

const resolutionData = [
  { hour: "00:00", time: 45 },
  { hour: "04:00", time: 38 },
  { hour: "08:00", time: 52 },
  { hour: "12:00", time: 35 },
  { hour: "16:00", time: 42 },
  { hour: "20:00", time: 30 },
];

export function DashboardPage() {
  return (
    <div className="p-6 space-y-6 max-w-[1440px] mx-auto">
      <div>
        <h1 className="text-2xl text-[#e6edf3] mb-1">Dashboard</h1>
        <p className="text-sm text-[#7d8590]">
          Overview of incident trends and system performance
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#161b22] border border-[#30363d] rounded-lg p-6 shadow-xl"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-[#f85149]/10 flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-[#f85149]" />
            </div>
            <div>
              <p className="text-xs text-[#7d8590]">Active Incidents</p>
              <p className="text-2xl text-[#e6edf3]">12</p>
            </div>
          </div>
          <p className="text-xs text-[#7d8590]">
            <span className="text-[#f85149]">+3</span> from yesterday
          </p>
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
              <p className="text-xs text-[#7d8590]">Resolved Today</p>
              <p className="text-2xl text-[#e6edf3]">28</p>
            </div>
          </div>
          <p className="text-xs text-[#7d8590]">
            <span className="text-[#3fb950]">94%</span> auto-resolved
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-[#161b22] border border-[#30363d] rounded-lg p-6 shadow-xl"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-[#58a6ff]/10 flex items-center justify-center">
              <Clock className="w-5 h-5 text-[#58a6ff]" />
            </div>
            <div>
              <p className="text-xs text-[#7d8590]">Avg Resolution</p>
              <p className="text-2xl text-[#e6edf3]">38m</p>
            </div>
          </div>
          <p className="text-xs text-[#7d8590]">
            <span className="text-[#3fb950]">-12m</span> improvement
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-[#161b22] border border-[#30363d] rounded-lg p-6 shadow-xl"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-[#d29922]/10 flex items-center justify-center">
              <Activity className="w-5 h-5 text-[#d29922]" />
            </div>
            <div>
              <p className="text-xs text-[#7d8590]">System Uptime</p>
              <p className="text-2xl text-[#e6edf3]">99.8%</p>
            </div>
          </div>
          <p className="text-xs text-[#7d8590]">Last 30 days</p>
        </motion.div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-[#161b22] border border-[#30363d] rounded-lg p-6 shadow-xl"
        >
          <h3 className="text-sm text-[#e6edf3] mb-4">Incidents This Week</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={incidentData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#30363d" />
              <XAxis dataKey="day" stroke="#7d8590" style={{ fontSize: "12px" }} />
              <YAxis stroke="#7d8590" style={{ fontSize: "12px" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#161b22",
                  border: "1px solid #30363d",
                  borderRadius: "6px",
                  color: "#e6edf3",
                }}
              />
              <Bar dataKey="incidents" fill="#58a6ff" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-[#161b22] border border-[#30363d] rounded-lg p-6 shadow-xl"
        >
          <h3 className="text-sm text-[#e6edf3] mb-4">Resolution Time (minutes)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={resolutionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#30363d" />
              <XAxis dataKey="hour" stroke="#7d8590" style={{ fontSize: "12px" }} />
              <YAxis stroke="#7d8590" style={{ fontSize: "12px" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#161b22",
                  border: "1px solid #30363d",
                  borderRadius: "6px",
                  color: "#e6edf3",
                }}
              />
              <Line
                type="monotone"
                dataKey="time"
                stroke="#3fb950"
                strokeWidth={2}
                dot={{ fill: "#3fb950", r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Incident List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-[#161b22] border border-[#30363d] rounded-lg shadow-xl"
      >
        <div className="flex items-center gap-2 px-6 py-4 border-b border-[#30363d]">
          <AlertCircle className="w-4 h-4 text-[#58a6ff]" />
          <h3 className="text-sm text-[#e6edf3]">Recent Incidents</h3>
        </div>
        <div className="divide-y divide-[#30363d]">
          {incidentsList.slice(0, 5).map((incident, index) => (
            <motion.div
              key={incident.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 + index * 0.1 }}
              className="p-4 hover:bg-[#0d1117] transition-colors cursor-pointer"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <Badge className={cn("px-2 py-0.5 text-xs", severityColors[incident.severity])}>
                      {incident.severity}
                    </Badge>
                    <Badge
                      variant="outline"
                      className={cn("px-2 py-0.5 text-xs", statusColors[incident.status])}
                    >
                      {incident.status}
                    </Badge>
                    <span className="text-xs text-[#7d8590]">#{incident.id}</span>
                  </div>
                  <p className="text-sm text-[#e6edf3] mb-1">{incident.title}</p>
                  <div className="flex items-center gap-4 text-xs text-[#7d8590]">
                    <div className="flex items-center gap-1">
                      <Server className="w-3 h-3" />
                      {incident.service}
                    </div>
                    <div>{incident.affectedUsers.toLocaleString()} users affected</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}