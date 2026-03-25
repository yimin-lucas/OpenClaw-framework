import type {
  ArchitectureModule,
  ModuleRuntimeStatus,
  RequestScenario,
  SimulationSnapshot,
  TimelineEntry,
} from "../types";

export const STEP_INTERVAL_MS = 1200;

export const createIdleStateMap = (
  modules: ArchitectureModule[],
): Record<string, ModuleRuntimeStatus> =>
  Object.fromEntries(modules.map((module) => [module.id, "idle" as const]));

export const buildSimulationSnapshot = (
  modules: ArchitectureModule[],
  scenario: RequestScenario,
  stepIndex: number,
): SimulationSnapshot => {
  const moduleStates = createIdleStateMap(modules);
  const latestNotes: Record<string, string> = {};

  if (stepIndex < 0) {
    return {
      moduleStates,
      timeline: [],
      trace: [],
      currentStep: null,
      activeFlows: [],
      latestNotes,
    };
  }

  const maxIndex = Math.min(stepIndex, scenario.steps.length - 1);
  const timeline: TimelineEntry[] = [];
  const trace: string[] = [];

  for (let i = 0; i <= maxIndex; i += 1) {
    const step = scenario.steps[i];

    step.moduleUpdates.forEach((update) => {
      moduleStates[update.moduleId] = update.status;
      latestNotes[update.moduleId] = update.note;
    });

    trace.push(step.activeModuleId);
    timeline.push({
      stepIndex: i,
      step,
      offsetMs: i * STEP_INTERVAL_MS,
    });
  }

  return {
    moduleStates,
    timeline,
    trace,
    currentStep: scenario.steps[maxIndex] ?? null,
    activeFlows: scenario.steps[maxIndex]?.flows ?? [],
    latestNotes,
  };
};

export const getUniqueScenarioPath = (scenario: RequestScenario): string[] => {
  const seen = new Set<string>();
  const uniquePath: string[] = [];

  scenario.steps.forEach((step) => {
    if (!seen.has(step.activeModuleId)) {
      seen.add(step.activeModuleId);
      uniquePath.push(step.activeModuleId);
    }
  });

  return uniquePath;
};

export const formatOffsetTime = (offsetMs: number): string => {
  const seconds = Math.floor(offsetMs / 1000);
  return `T+${seconds}s`;
};
