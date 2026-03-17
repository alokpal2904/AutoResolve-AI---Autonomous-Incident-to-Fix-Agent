import { Sparkles, AlertTriangle, CheckCircle2, Brain } from "lucide-react";
import { Progress } from "../ui/progress";
import { motion } from "motion/react";
import { cn } from "../ui/utils";

interface AIExplanationPanelProps {
  explanation: {
    rootCause: string;
    reasoning: string;
    fixLogic: string;
    riskAssessment: string;
  };
  confidence: number;
  riskLevel: "low" | "medium" | "high";
}

const riskConfig = {
  low: {
    color: "text-[#3fb950]",
    bg: "bg-[#3fb950]/10",
    border: "border-[#3fb950]/20",
    icon: CheckCircle2,
  },
  medium: {
    color: "text-[#d29922]",
    bg: "bg-[#d29922]/10",
    border: "border-[#d29922]/20",
    icon: AlertTriangle,
  },
  high: {
    color: "text-[#f85149]",
    bg: "bg-[#f85149]/10",
    border: "border-[#f85149]/20",
    icon: AlertTriangle,
  },
};

export function AIExplanationPanel({
  explanation,
  confidence,
  riskLevel,
}: AIExplanationPanelProps) {
  const risk = riskConfig[riskLevel];
  const RiskIcon = risk.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3 }}
      className="bg-[#161b22] border border-[#30363d] rounded-lg overflow-hidden shadow-xl"
    >
      <div className="flex items-center gap-2 px-4 py-3 border-b border-[#30363d]">
        <Brain className="w-4 h-4 text-[#58a6ff]" />
        <h3 className="text-sm text-[#e6edf3]">AI Analysis</h3>
      </div>

      <div className="p-6 space-y-4">
        {/* Confidence Score */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#58a6ff]" />
              <span className="text-sm text-[#e6edf3]">Confidence Score</span>
            </div>
            <span className="text-sm text-[#58a6ff]">{confidence}%</span>
          </div>
          <Progress
            value={confidence}
            className="h-2 bg-[#21262d]"
            indicatorClassName="bg-[#58a6ff]"
          />
        </div>

        {/* Risk Level */}
        <div className={cn("p-3 rounded border", risk.bg, risk.border)}>
          <div className="flex items-center gap-2 mb-1">
            <RiskIcon className={cn("w-4 h-4", risk.color)} />
            <span className={cn("text-sm capitalize", risk.color)}>
              {riskLevel} Risk Level
            </span>
          </div>
          <p className="text-xs text-[#7d8590]">{explanation.riskAssessment}</p>
        </div>

        {/* Root Cause */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-1 h-4 bg-[#58a6ff] rounded" />
            <h4 className="text-sm text-[#e6edf3]">Root Cause</h4>
          </div>
          <p className="text-xs text-[#7d8590] leading-relaxed pl-3">
            {explanation.rootCause}
          </p>
        </div>

        {/* Reasoning */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-1 h-4 bg-[#d29922] rounded" />
            <h4 className="text-sm text-[#e6edf3]">AI Reasoning</h4>
          </div>
          <p className="text-xs text-[#7d8590] leading-relaxed pl-3">
            {explanation.reasoning}
          </p>
        </div>

        {/* Fix Logic */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-1 h-4 bg-[#3fb950] rounded" />
            <h4 className="text-sm text-[#e6edf3]">Fix Logic</h4>
          </div>
          <div className="text-xs text-[#7d8590] leading-relaxed pl-3 space-y-1 whitespace-pre-line">
            {explanation.fixLogic}
          </div>
        </div>

        {/* AI Signature */}
        <div className="pt-4 border-t border-[#30363d]">
          <div className="flex items-center gap-2 text-xs text-[#7d8590]">
            <Sparkles className="w-3 h-3 text-[#58a6ff]" />
            <span>Analysis powered by DevGuardian Engine v2.4</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}