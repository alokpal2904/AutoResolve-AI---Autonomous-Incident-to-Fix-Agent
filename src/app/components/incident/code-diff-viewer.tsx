import { Code } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { ScrollArea } from "../ui/scroll-area";
import { motion } from "motion/react";

interface CodeDiffViewerProps {
  originalCode: string;
  fixedCode: string;
}

export function CodeDiffViewer({ originalCode, fixedCode }: CodeDiffViewerProps) {
  const originalLines = originalCode.split("\n");
  const fixedLines = fixedCode.split("\n");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="bg-[#161b22] border border-[#30363d] rounded-lg overflow-hidden shadow-xl"
    >
      <div className="flex items-center gap-2 px-4 py-3 border-b border-[#30363d]">
        <Code className="w-4 h-4 text-[#58a6ff]" />
        <h3 className="text-sm text-[#e6edf3]">Code Diff Viewer</h3>
      </div>

      <Tabs defaultValue="split" className="w-full">
        <div className="px-4 py-2 border-b border-[#30363d] bg-[#0d1117]">
          <TabsList className="bg-[#161b22] border border-[#30363d]">
            <TabsTrigger value="split" className="data-[state=active]:bg-[#21262d]">
              Split View
            </TabsTrigger>
            <TabsTrigger value="original" className="data-[state=active]:bg-[#21262d]">
              Original
            </TabsTrigger>
            <TabsTrigger value="fixed" className="data-[state=active]:bg-[#21262d]">
              Fixed
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="split" className="mt-0">
          <div className="grid grid-cols-2 divide-x divide-[#30363d]">
            {/* Original Code */}
            <div className="bg-[#0d1117]">
              <div className="px-4 py-2 bg-[#f85149]/10 border-b border-[#30363d]">
                <p className="text-xs text-[#f85149] font-mono">Original Code</p>
              </div>
              <ScrollArea className="h-[400px]">
                <div className="font-mono text-xs">
                  {originalLines.map((line, index) => (
                    <div
                      key={index}
                      className="px-4 py-1 hover:bg-[#161b22] transition-colors"
                    >
                      <span className="inline-block w-8 text-right mr-4 select-none text-[#7d8590]">
                        {index + 1}
                      </span>
                      <span className="text-[#e6edf3]">{line || " "}</span>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </div>

            {/* Fixed Code */}
            <div className="bg-[#0d1117]">
              <div className="px-4 py-2 bg-[#3fb950]/10 border-b border-[#30363d]">
                <p className="text-xs text-[#3fb950] font-mono">AI Generated Fix</p>
              </div>
              <ScrollArea className="h-[400px]">
                <div className="font-mono text-xs">
                  {fixedLines.map((line, index) => {
                    const isAddition = 
                      line.includes("Fix:") || 
                      line.includes("if session is None") ||
                      line.includes("if session_data is None") ||
                      line.includes("if user_id is None") ||
                      line.includes("session_data = session.data") ||
                      line.includes("Add null check");
                    const isModified = 
                      !isAddition && (
                        line.includes("session_data =") || 
                        line.includes("user_id =") ||
                        line.includes("hasattr(session")
                      );
                    
                    return (
                      <div
                        key={index}
                        className={`px-4 py-1 transition-colors ${
                          isAddition
                            ? "bg-[#3fb950]/10"
                            : isModified
                            ? "bg-[#58a6ff]/10"
                            : "hover:bg-[#161b22]"
                        }`}
                      >
                        <span className="inline-block w-8 text-right mr-4 select-none text-[#7d8590]">
                          {index + 1}
                        </span>
                        <span
                          className={
                            isAddition
                              ? "text-[#3fb950]"
                              : isModified
                              ? "text-[#58a6ff]"
                              : "text-[#e6edf3]"
                          }
                        >
                          {line || " "}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </ScrollArea>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="original" className="mt-0">
          <div className="bg-[#0d1117]">
            <ScrollArea className="h-[448px]">
              <div className="font-mono text-xs p-4">
                {originalLines.map((line, index) => (
                  <div key={index} className="py-1">
                    <span className="inline-block w-8 text-right mr-4 select-none text-[#7d8590]">
                      {index + 1}
                    </span>
                    <span className="text-[#e6edf3]">{line || " "}</span>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>
        </TabsContent>

        <TabsContent value="fixed" className="mt-0">
          <div className="bg-[#0d1117]">
            <ScrollArea className="h-[448px]">
              <div className="font-mono text-xs p-4">
                {fixedLines.map((line, index) => (
                  <div key={index} className="py-1">
                    <span className="inline-block w-8 text-right mr-4 select-none text-[#7d8590]">
                      {index + 1}
                    </span>
                    <span className="text-[#e6edf3]">{line || " "}</span>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}