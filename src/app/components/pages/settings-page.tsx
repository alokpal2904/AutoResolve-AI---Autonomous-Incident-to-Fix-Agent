import { Settings, Bell, Shield, Zap, Users, Database } from "lucide-react";
import { motion } from "motion/react";
import { Switch } from "../ui/switch";
import { Label } from "../ui/label";
import { Input } from "../ui/input";

export function SettingsPage() {
  return (
    <div className="p-6 space-y-6 max-w-[1440px] mx-auto">
      <div>
        <h1 className="text-2xl text-[#e6edf3] mb-1">Settings</h1>
        <p className="text-sm text-[#7d8590]">
          Configure DevGuardian preferences and integrations
        </p>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* General Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="col-span-2 bg-[#161b22] border border-[#30363d] rounded-lg shadow-xl"
        >
          <div className="flex items-center gap-2 px-6 py-4 border-b border-[#30363d]">
            <Settings className="w-4 h-4 text-[#58a6ff]" />
            <h3 className="text-sm text-[#e6edf3]">General Settings</h3>
          </div>

          <div className="p-6 space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-sm text-[#e6edf3]">Auto-Fix Generation</Label>
                  <p className="text-xs text-[#7d8590]">
                    Automatically generate fixes for detected incidents
                  </p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-sm text-[#e6edf3]">Auto-Deploy Fixes</Label>
                  <p className="text-xs text-[#7d8590]">
                    Automatically deploy approved fixes to staging
                  </p>
                </div>
                <Switch />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-sm text-[#e6edf3]">Real-time Monitoring</Label>
                  <p className="text-xs text-[#7d8590]">
                    Enable continuous monitoring of production systems
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
            </div>

            <div className="pt-4 border-t border-[#30363d]">
              <Label className="text-sm text-[#e6edf3] mb-2 block">AI Confidence Threshold</Label>
              <Input
                type="number"
                defaultValue="85"
                className="bg-[#0d1117] border-[#30363d] text-[#e6edf3]"
              />
              <p className="text-xs text-[#7d8590] mt-1">
                Minimum confidence score (0-100) required to auto-apply fixes
              </p>
            </div>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-[#161b22] border border-[#30363d] rounded-lg shadow-xl"
        >
          <div className="flex items-center gap-2 px-6 py-4 border-b border-[#30363d]">
            <Zap className="w-4 h-4 text-[#58a6ff]" />
            <h3 className="text-sm text-[#e6edf3]">Quick Actions</h3>
          </div>

          <div className="p-4 space-y-2">
            <button className="w-full px-4 py-2 bg-[#0d1117] text-[#e6edf3] text-sm rounded hover:bg-[#21262d] transition-colors text-left border border-[#30363d]">
              Export Configuration
            </button>
            <button className="w-full px-4 py-2 bg-[#0d1117] text-[#e6edf3] text-sm rounded hover:bg-[#21262d] transition-colors text-left border border-[#30363d]">
              Import Configuration
            </button>
            <button className="w-full px-4 py-2 bg-[#0d1117] text-[#e6edf3] text-sm rounded hover:bg-[#21262d] transition-colors text-left border border-[#30363d]">
              Reset to Defaults
            </button>
            <button className="w-full px-4 py-2 bg-[#f85149]/10 text-[#f85149] text-sm rounded hover:bg-[#f85149]/20 transition-colors text-left border border-[#f85149]/20">
              Clear All Data
            </button>
          </div>
        </motion.div>
      </div>

      {/* Notifications */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-[#161b22] border border-[#30363d] rounded-lg shadow-xl"
      >
        <div className="flex items-center gap-2 px-6 py-4 border-b border-[#30363d]">
          <Bell className="w-4 h-4 text-[#58a6ff]" />
          <h3 className="text-sm text-[#e6edf3]">Notification Preferences</h3>
        </div>

        <div className="p-6 grid grid-cols-3 gap-6">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-sm text-[#e6edf3]">Email Notifications</Label>
              <p className="text-xs text-[#7d8590]">Receive updates via email</p>
            </div>
            <Switch defaultChecked />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-sm text-[#e6edf3]">Slack Integration</Label>
              <p className="text-xs text-[#7d8590]">Send alerts to Slack</p>
            </div>
            <Switch defaultChecked />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-sm text-[#e6edf3]">PagerDuty Alerts</Label>
              <p className="text-xs text-[#7d8590]">Critical incidents only</p>
            </div>
            <Switch />
          </div>
        </div>
      </motion.div>

      {/* Integrations */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-[#161b22] border border-[#30363d] rounded-lg shadow-xl"
      >
        <div className="flex items-center gap-2 px-6 py-4 border-b border-[#30363d]">
          <Database className="w-4 h-4 text-[#58a6ff]" />
          <h3 className="text-sm text-[#e6edf3]">Integrations</h3>
        </div>

        <div className="p-6 grid grid-cols-2 gap-6">
          <div className="p-4 bg-[#0d1117] rounded border border-[#30363d]">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded bg-[#58a6ff]/10 flex items-center justify-center">
                  <Shield className="w-4 h-4 text-[#58a6ff]" />
                </div>
                <span className="text-sm text-[#e6edf3]">GitHub</span>
              </div>
              <span className="px-2 py-0.5 bg-[#3fb950]/10 text-[#3fb950] text-xs rounded border border-[#3fb950]/20">
                Connected
              </span>
            </div>
            <p className="text-xs text-[#7d8590]">Repository: acme-corp/api-service</p>
          </div>

          <div className="p-4 bg-[#0d1117] rounded border border-[#30363d]">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded bg-[#58a6ff]/10 flex items-center justify-center">
                  <Users className="w-4 h-4 text-[#58a6ff]" />
                </div>
                <span className="text-sm text-[#e6edf3]">Datadog</span>
              </div>
              <span className="px-2 py-0.5 bg-[#3fb950]/10 text-[#3fb950] text-xs rounded border border-[#3fb950]/20">
                Connected
              </span>
            </div>
            <p className="text-xs text-[#7d8590]">Monitoring: Production & Staging</p>
          </div>

          <div className="p-4 bg-[#0d1117] rounded border border-[#30363d]">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded bg-[#58a6ff]/10 flex items-center justify-center">
                  <Bell className="w-4 h-4 text-[#58a6ff]" />
                </div>
                <span className="text-sm text-[#e6edf3]">Sentry</span>
              </div>
              <span className="px-2 py-0.5 bg-[#7d8590]/10 text-[#7d8590] text-xs rounded border border-[#7d8590]/20">
                Not Connected
              </span>
            </div>
            <p className="text-xs text-[#7d8590]">Error tracking & monitoring</p>
          </div>

          <div className="p-4 bg-[#0d1117] rounded border border-[#30363d]">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded bg-[#58a6ff]/10 flex items-center justify-center">
                  <Database className="w-4 h-4 text-[#58a6ff]" />
                </div>
                <span className="text-sm text-[#e6edf3]">Jira</span>
              </div>
              <span className="px-2 py-0.5 bg-[#7d8590]/10 text-[#7d8590] text-xs rounded border border-[#7d8590]/20">
                Not Connected
              </span>
            </div>
            <p className="text-xs text-[#7d8590]">Issue tracking & project management</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
