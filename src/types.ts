export type ModuleRuntimeStatus =
  | "idle"
  | "activated"
  | "processing"
  | "calling_dependency"
  | "waiting"
  | "success"
  | "failed";

export type FlowType = "data" | "control" | "state";

export type ViewLayer = "high-level" | "detailed";

export interface ArchitectureModule {
  id: string;
  name: string;
  purpose: string;
  shortDescription: string;
  inputs: string[];
  outputs: string[];
  failurePoints: string[];
  category: "core" | "support" | "observability";
  icon: string;
  position: { x: number; y: number };
}

export interface ArchitectureEdge {
  id: string;
  source: string;
  target: string;
  label: string;
  type: FlowType;
}

export interface FlowTransition {
  id: string;
  type: FlowType;
  from: string;
  to: string;
  label: string;
}

export interface StepModuleUpdate {
  moduleId: string;
  status: ModuleRuntimeStatus;
  note: string;
}

export interface SimulationStep {
  id: string;
  title: string;
  explanation: string;
  activeModuleId: string;
  moduleUpdates: StepModuleUpdate[];
  flows: FlowTransition[];
  logs: string[];
}

export interface RequestScenario {
  id: string;
  name: string;
  category: string;
  difficulty: "simple" | "intermediate" | "complex";
  summary: string;
  longDescription: string;
  requestTemplate: string;
  expectedOutput: string;
  steps: SimulationStep[];
}

export interface UseCase {
  id: string;
  title: string;
  industry: string;
  icon: string;
  summary: string;
  businessWorkflow: string[];
  architectureMapping: { step: string; modules: string[] }[];
  sampleOutput: string;
}

export interface GuidedStep {
  id: string;
  title: string;
  content: string;
  highlightModules: string[];
  tip: string;
}

export interface TimelineEntry {
  stepIndex: number;
  step: SimulationStep;
  offsetMs: number;
}

export interface SimulationSnapshot {
  moduleStates: Record<string, ModuleRuntimeStatus>;
  timeline: TimelineEntry[];
  trace: string[];
  currentStep: SimulationStep | null;
  activeFlows: FlowTransition[];
  latestNotes: Record<string, string>;
}

export type PageId = "home" | "explorer" | "scenarios" | "usecases" | "learn";
