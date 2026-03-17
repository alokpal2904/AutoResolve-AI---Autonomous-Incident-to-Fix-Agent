import { Terminal } from "lucide-react";
import { ScrollArea } from "../ui/scroll-area";
import { motion } from "motion/react";

interface ErrorLogPanelProps {
  errorMessage: string;
  stackTrace: string;
}

export function ErrorLogPanel({ errorMessage, stackTrace }: ErrorLogPanelProps) {
  // Highlight error lines
  const lines = stackTrace.split("\n");

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.1 }}
      className="bg-[#161b22] border border-[#30363d] rounded-lg overflow-hidden shadow-xl"
    >
      <div className="flex items-center gap-2 px-4 py-3 border-b border-[#30363d] bg-[#0d1117]">
        <Terminal className="w-4 h-4 text-[#f85149]" />
        <h3 className="text-sm text-[#e6edf3]">Error Log</h3>
        <div className="ml-auto flex gap-1">
          <div className="w-3 h-3 rounded-full bg-[#f85149]" />
          <div className="w-3 h-3 rounded-full bg-[#d29922]" />
          <div className="w-3 h-3 rounded-full bg-[#3fb950]" />
        </div>
      </div>

      <div className="p-4 bg-[#0d1117]">
        <div className="mb-3 p-3 bg-[#f85149]/10 border border-[#f85149]/20 rounded">
          <p className="text-xs text-[#7d8590] mb-1">Error Message</p>
          <p className="text-sm text-[#f85149] font-mono">{errorMessage}</p>
        </div>

        <ScrollArea className="h-[300px] font-mono text-xs">
          <div className="space-y-px">
            {lines.map((line, index) => {
              const isErrorLine =
                line.includes("Error") || line.includes("Exception") || line.includes("raise");
              const isFilePath = line.includes('File "');

              return (
                <div
                  key={index}
                  className={`px-3 py-1 ${
                    isErrorLine
                      ? "bg-[#f85149]/10 text-[#f85149]"
                      : isFilePath
                      ? "text-[#58a6ff]"
                      : "text-[#7d8590]"
                  }`}
                >
                  <span className="inline-block w-8 text-right mr-4 select-none opacity-50">
                    {index + 1}
                  </span>
                  {line || " "}
                </div>
              );
            })}
          </div>
        </ScrollArea>
      </div>
    </motion.div>
  );
}
