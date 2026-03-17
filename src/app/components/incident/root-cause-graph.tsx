import { useCallback } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  Node,
  Edge,
  Position,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { motion } from "motion/react";
import { Globe, Server, Code, Bug } from "lucide-react";

interface RootCauseGraphProps {
  graph: {
    nodes: Array<{
      id: string;
      type: string;
      label: string;
      status: string;
    }>;
    edges: Array<{
      id: string;
      source: string;
      target: string;
    }>;
  };
}

const nodeIcons = {
  endpoint: Globe,
  service: Server,
  function: Code,
  bug: Bug,
};

function CustomNode({ data }: { data: any }) {
  const Icon = nodeIcons[data.type as keyof typeof nodeIcons] || Code;

  return (
    <div className="px-4 py-3 bg-[#161b22] border-2 border-[#f85149] rounded-lg shadow-lg min-w-[160px]">
      <div className="flex items-center gap-2 mb-1">
        <Icon className="w-4 h-4 text-[#f85149]" />
        <span className="text-xs text-[#7d8590] uppercase">{data.type}</span>
      </div>
      <div className="text-sm text-[#e6edf3]">{data.label}</div>
    </div>
  );
}

const nodeTypes = {
  custom: CustomNode,
};

export function RootCauseGraph({ graph }: RootCauseGraphProps) {
  const nodes: Node[] = graph.nodes.map((node, index) => ({
    id: node.id,
    type: "custom",
    position: { x: 50, y: index * 120 },
    data: {
      label: node.label,
      type: node.type,
      status: node.status,
    },
    sourcePosition: Position.Bottom,
    targetPosition: Position.Top,
  }));

  const edges: Edge[] = graph.edges.map((edge) => ({
    id: edge.id,
    source: edge.source,
    target: edge.target,
    animated: true,
    style: {
      stroke: "#f85149",
      strokeWidth: 2,
    },
  }));

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.1 }}
      className="bg-[#161b22] border border-[#30363d] rounded-lg overflow-hidden shadow-xl"
    >
      <div className="flex items-center gap-2 px-4 py-3 border-b border-[#30363d]">
        <Bug className="w-4 h-4 text-[#58a6ff]" />
        <h3 className="text-sm text-[#e6edf3]">AI Root Cause Analysis</h3>
      </div>

      <div className="h-[380px] bg-[#0d1117]">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          fitView
          className="bg-[#0d1117]"
          proOptions={{ hideAttribution: true }}
        >
          <Background color="#30363d" gap={16} />
          <Controls className="bg-[#161b22] border-[#30363d]" />
        </ReactFlow>
      </div>
    </motion.div>
  );
}
