import { useEffect, useMemo, useState } from "react";
import ArchitectureGraph from "./components/ArchitectureGraph";
import ControlBar from "./components/ControlBar";
import ModuleDetailPanel from "./components/ModuleDetailPanel";
import PathComparison from "./components/PathComparison";
import StateLegend from "./components/StateLegend";
import TimelinePanel from "./components/TimelinePanel";
import {
  ARCHITECTURE_EDGES,
  ARCHITECTURE_MODULES,
  STATUS_LABELS,
} from "./data/modules";
import { REQUEST_SCENARIOS } from "./data/scenarios";
import {
  STEP_INTERVAL_MS,
  buildSimulationSnapshot,
  getUniqueScenarioPath,
} from "./engine/simulator";

const scenarioById = Object.fromEntries(
  REQUEST_SCENARIOS.map((scenario) => [scenario.id, scenario]),
);

const moduleNameById = Object.fromEntries(
  ARCHITECTURE_MODULES.map((module) => [module.id, module.name]),
);

const fallbackCompareScenarioId = REQUEST_SCENARIOS[1]?.id ?? REQUEST_SCENARIOS[0].id;

const App = () => {
  const [selectedScenarioId, setSelectedScenarioId] = useState(REQUEST_SCENARIOS[0].id);
  const [compareScenarioId, setCompareScenarioId] = useState(fallbackCompareScenarioId);
  const [requestText, setRequestText] = useState(REQUEST_SCENARIOS[0].requestTemplate);

  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(-1);
  const [speed, setSpeed] = useState(1);
  const [selectedModuleId, setSelectedModuleId] = useState<string | null>(
    ARCHITECTURE_MODULES[0]?.id ?? null,
  );

  const selectedScenario = scenarioById[selectedScenarioId];
  const compareScenario = scenarioById[compareScenarioId] ?? selectedScenario;

  useEffect(() => {
    setRequestText(selectedScenario.requestTemplate);
    setHasStarted(false);
    setIsPlaying(false);
    setCurrentStepIndex(-1);
  }, [selectedScenario]);

  useEffect(() => {
    if (!hasStarted || !isPlaying) {
      return;
    }

    if (currentStepIndex >= selectedScenario.steps.length - 1) {
      setIsPlaying(false);
      return;
    }

    const tickMs = Math.max(250, Math.round(STEP_INTERVAL_MS / speed));
    const timer = window.setTimeout(() => {
      setCurrentStepIndex((prev) => Math.min(prev + 1, selectedScenario.steps.length - 1));
    }, tickMs);

    return () => window.clearTimeout(timer);
  }, [currentStepIndex, hasStarted, isPlaying, selectedScenario.steps.length, speed]);

  const snapshot = useMemo(
    () => buildSimulationSnapshot(ARCHITECTURE_MODULES, selectedScenario, currentStepIndex),
    [currentStepIndex, selectedScenario],
  );

  const selectedModule =
    ARCHITECTURE_MODULES.find((module) => module.id === selectedModuleId) ?? null;

  const selectedModuleStatus = selectedModule
    ? snapshot.moduleStates[selectedModule.id] ?? "idle"
    : "idle";

  const activeModuleStatus = snapshot.currentStep
    ? snapshot.moduleStates[snapshot.currentStep.activeModuleId] ?? "idle"
    : "idle";

  const selectedModuleUpstream = useMemo(
    () =>
      selectedModule
        ? ARCHITECTURE_EDGES.filter((edge) => edge.target === selectedModule.id)
            .map((edge) => ARCHITECTURE_MODULES.find((module) => module.id === edge.source))
            .filter((module): module is (typeof ARCHITECTURE_MODULES)[number] => Boolean(module))
        : [],
    [selectedModule],
  );

  const selectedModuleDownstream = useMemo(
    () =>
      selectedModule
        ? ARCHITECTURE_EDGES.filter((edge) => edge.source === selectedModule.id)
            .map((edge) => ARCHITECTURE_MODULES.find((module) => module.id === edge.target))
            .filter((module): module is (typeof ARCHITECTURE_MODULES)[number] => Boolean(module))
        : [],
    [selectedModule],
  );

  const primaryPath = useMemo(() => getUniqueScenarioPath(selectedScenario), [selectedScenario]);
  const secondaryPath = useMemo(() => getUniqueScenarioPath(compareScenario), [compareScenario]);

  const canStepForward = hasStarted && currentStepIndex < selectedScenario.steps.length - 1;
  const canStepBackward = hasStarted && currentStepIndex > 0;

  const handleStart = () => {
    setHasStarted(true);
    setCurrentStepIndex(0);
    setIsPlaying(true);
  };

  const handlePlayPause = () => {
    if (!hasStarted) {
      setHasStarted(true);
      setCurrentStepIndex(0);
      setIsPlaying(true);
      return;
    }

    setIsPlaying((prev) => !prev);
  };

  const handleNext = () => {
    if (!hasStarted) {
      setHasStarted(true);
      setCurrentStepIndex(0);
      return;
    }
    setIsPlaying(false);
    setCurrentStepIndex((prev) => Math.min(prev + 1, selectedScenario.steps.length - 1));
  };

  const handlePrevious = () => {
    setIsPlaying(false);
    setCurrentStepIndex((prev) => Math.max(prev - 1, 0));
  };

  const handleReset = () => {
    setHasStarted(false);
    setIsPlaying(false);
    setCurrentStepIndex(-1);
  };

  const handleReplay = () => {
    setHasStarted(true);
    setCurrentStepIndex(0);
    setIsPlaying(true);
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <p className="eyebrow">OpenClaw Runtime Explorer</p>
          <h1>Interactive Architecture Visualization</h1>
          <p>{selectedScenario.summary}</p>
        </div>
        <div className="header-status">
          <span>Scenario steps: {selectedScenario.steps.length}</span>
          <span>Active step status: {STATUS_LABELS[activeModuleStatus]}</span>
        </div>
      </header>

      <ControlBar
        scenarios={REQUEST_SCENARIOS}
        selectedScenarioId={selectedScenarioId}
        compareScenarioId={compareScenarioId}
        requestText={requestText}
        speed={speed}
        hasStarted={hasStarted}
        isPlaying={isPlaying}
        canStepForward={canStepForward}
        canStepBackward={canStepBackward}
        onScenarioChange={(scenarioId) => {
          setSelectedScenarioId(scenarioId);
          if (scenarioId === compareScenarioId && REQUEST_SCENARIOS.length > 1) {
            const nextCompare = REQUEST_SCENARIOS.find((item) => item.id !== scenarioId);
            setCompareScenarioId(nextCompare?.id ?? scenarioId);
          }
        }}
        onCompareScenarioChange={setCompareScenarioId}
        onRequestTextChange={setRequestText}
        onStart={handleStart}
        onPlayPause={handlePlayPause}
        onNext={handleNext}
        onPrevious={handlePrevious}
        onReset={handleReset}
        onReplay={handleReplay}
        onSpeedChange={setSpeed}
      />

      <PathComparison
        primaryName={selectedScenario.name}
        compareName={compareScenario.name}
        primaryPath={primaryPath}
        comparePath={secondaryPath}
        moduleNameById={moduleNameById}
      />

      <StateLegend />

      <section className="workspace-layout">
        <div className="graph-pane">
          <ArchitectureGraph
            modules={ARCHITECTURE_MODULES}
            edges={ARCHITECTURE_EDGES}
            moduleStates={snapshot.moduleStates}
            activeModuleId={snapshot.currentStep?.activeModuleId ?? null}
            selectedModuleId={selectedModuleId}
            activeFlows={snapshot.activeFlows}
            onSelectModule={setSelectedModuleId}
          />
        </div>

        <ModuleDetailPanel
          module={selectedModule}
          status={selectedModuleStatus}
          latestNote={selectedModule ? snapshot.latestNotes[selectedModule.id] : undefined}
          upstream={selectedModuleUpstream}
          downstream={selectedModuleDownstream}
        />
      </section>

      <TimelinePanel
        requestText={requestText}
        currentStep={snapshot.currentStep}
        timeline={snapshot.timeline}
        trace={snapshot.trace}
        moduleNameById={moduleNameById}
        totalSteps={selectedScenario.steps.length}
      />
    </div>
  );
};

export default App;
