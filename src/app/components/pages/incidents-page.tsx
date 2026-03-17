import { mockIncident } from "../../data/mock-data";
import { IncidentSummaryCard } from "../incident/incident-summary-card";
import { ErrorLogPanel } from "../incident/error-log-panel";
import { RootCauseGraph } from "../incident/root-cause-graph";
import { CodeDiffViewer } from "../incident/code-diff-viewer";
import { TestValidationPanel } from "../incident/test-validation-panel";
import { AIExplanationPanel } from "../incident/ai-explanation-panel";
import { IncidentTimeline } from "../incident/incident-timeline";

export function IncidentsPage() {
  return (
    <div className="p-6 space-y-6 max-w-[1440px] mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl text-[#e6edf3] mb-1">Incident Investigation</h1>
          <p className="text-sm text-[#7d8590]">
            AI-powered root cause analysis and automated fix generation
          </p>
        </div>
      </div>

      {/* Incident Summary */}
      <IncidentSummaryCard incident={mockIncident} />

      {/* Timeline */}
      <IncidentTimeline timeline={mockIncident.timeline} />

      {/* Error Log and Root Cause Graph */}
      <div className="grid grid-cols-2 gap-6">
        <ErrorLogPanel
          errorMessage={mockIncident.errorMessage}
          stackTrace={mockIncident.stackTrace}
        />
        <RootCauseGraph graph={mockIncident.rootCauseGraph} />
      </div>

      {/* Code Diff Viewer */}
      <CodeDiffViewer
        originalCode={mockIncident.originalCode}
        fixedCode={mockIncident.fixedCode}
      />

      {/* Test Validation and AI Explanation */}
      <div className="grid grid-cols-2 gap-6">
        <TestValidationPanel tests={mockIncident.tests} />
        <AIExplanationPanel
          explanation={mockIncident.aiExplanation}
          confidence={mockIncident.confidence}
          riskLevel={mockIncident.riskLevel}
        />
      </div>
    </div>
  );
}
