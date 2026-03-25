export type ModuleRuntimeStatus =
  | "idle"
  | "activated"
  | "processing"
  | "calling_dependency"
  | "waiting"
  | "success"
  | "failed";

export type FlowType = "data" | "control" | "state";

export interface ArchitectureModule {
  id: string;
  name: string;
  purpose: string;
  inputs: string[];
  outputs: string[];
  failurePoints: string[];
  position: {
    x: number;
    y: number;
  };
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
  summary: string;
  requestTemplate: string;
  steps: SimulationStep[];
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
