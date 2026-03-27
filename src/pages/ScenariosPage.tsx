import { useEffect, useMemo, useState } from "react";
import ArchitectureGraph from "../components/ArchitectureGraph";
import { ARCHITECTURE_EDGES, ARCHITECTURE_MODULES } from "../data/modules";
import { REQUEST_SCENARIOS } from "../data/scenarios";
import { STEP_INTERVAL_MS, buildSimulationSnapshot } from "../engine/simulator";


const moduleNameById = Object.fromEntries(ARCHITECTURE_MODULES.map((m) => [m.id, m.name]));

const difficultyColors: Record<string, string> = {
  simple: "var(--ok)",
  intermediate: "var(--accent)",
  complex: "var(--accent-2)",
};

const ScenariosPage = () => {
  const [selectedId, setSelectedId] = useState(REQUEST_SCENARIOS[0].id);
  const scenario = REQUEST_SCENARIOS.find((s) => s.id === selectedId) ?? REQUEST_SCENARIOS[0];

  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [stepIndex, setStepIndex] = useState(-1);
  const [speed, setSpeed] = useState(1);

  useEffect(() => {
    setHasStarted(false);
    setIsPlaying(false);
    setStepIndex(-1);
  }, [selectedId]);

  useEffect(() => {
    if (!hasStarted || !isPlaying || stepIndex >= scenario.steps.length - 1) {
      if (stepIndex >= scenario.steps.length - 1) setIsPlaying(false);
      return;
    }
    const ms = Math.max(300, Math.round(STEP_INTERVAL_MS / speed));
    const timer = setTimeout(() => setStepIndex((i) => Math.min(i + 1, scenario.steps.length - 1)), ms);
    return () => clearTimeout(timer);
  }, [hasStarted, isPlaying, stepIndex, scenario.steps.length, speed]);

  const snapshot = useMemo(
    () => buildSimulationSnapshot(ARCHITECTURE_MODULES, scenario, stepIndex),
    [scenario, stepIndex],
  );

  const handlePlay = () => {
    if (!hasStarted) {
      setHasStarted(true);
      setStepIndex(0);
      setIsPlaying(true);
    } else {
      setIsPlaying((p) => !p);
    }
  };

  const handleReset = () => {
    setHasStarted(false);
    setIsPlaying(false);
    setStepIndex(-1);
  };

  return (
    <div className="page page--scenarios">
      <div className="page-header">
        <div>
          <h1>Scenario Playground</h1>
          <p className="page-subtitle">
            Select a scenario to see how requests flow through the architecture step by step.
            Watch modules activate, data flow between them, and observe the final output.
          </p>
        </div>
      </div>

      {/* Scenario selector cards */}
      <div className="scenario-selector">
        {REQUEST_SCENARIOS.map((s) => (
          <button
            key={s.id}
            className={`scenario-card ${selectedId === s.id ? "scenario-card--active" : ""}`}
            onClick={() => setSelectedId(s.id)}
          >
            <div className="scenario-card__difficulty" style={{ color: difficultyColors[s.difficulty] }}>
              {s.difficulty}
            </div>
            <h3>{s.name}</h3>
            <p>{s.summary}</p>
          </button>
        ))}
      </div>

      {/* Scenario detail */}
      <div className="scenario-detail">
        <div className="scenario-detail__info">
          <h2>{scenario.name}</h2>
          <p>{scenario.longDescription}</p>
          <div className="scenario-meta">
            <span className="scenario-meta__item">
              <strong>Request:</strong> {scenario.requestTemplate}
            </span>
            <span className="scenario-meta__item">
              <strong>Expected Output:</strong> {scenario.expectedOutput}
            </span>
            <span className="scenario-meta__item">
              <strong>Steps:</strong> {scenario.steps.length}
            </span>
          </div>
        </div>

        {/* Playback controls */}
        <div className="playback-bar">
          <button className="btn btn--primary" onClick={handlePlay}>
            {!hasStarted ? "▶ Start" : isPlaying ? "⏸ Pause" : "▶ Resume"}
          </button>
          <button
            className="btn btn--outline"
            disabled={!hasStarted || stepIndex <= 0}
            onClick={() => { setIsPlaying(false); setStepIndex((i) => Math.max(i - 1, 0)); }}
          >
            ◄ Prev
          </button>
          <button
            className="btn btn--outline"
            disabled={!hasStarted || stepIndex >= scenario.steps.length - 1}
            onClick={() => { setIsPlaying(false); setStepIndex((i) => Math.min(i + 1, scenario.steps.length - 1)); }}
          >
            Next ►
          </button>
          <button className="btn btn--outline" onClick={handleReset}>
            ↺ Reset
          </button>
          <div className="speed-select">
            <label>Speed</label>
            <select value={speed} onChange={(e) => setSpeed(Number(e.target.value))}>
              <option value={0.5}>0.5x</option>
              <option value={1}>1x</option>
              <option value={1.5}>1.5x</option>
              <option value={2}>2x</option>
            </select>
          </div>
          <div className="step-progress">
            Step {hasStarted ? stepIndex + 1 : 0} / {scenario.steps.length}
          </div>
        </div>
      </div>

      {/* Live architecture view */}
      <div className="scenario-workspace">
        <div className="graph-pane graph-pane--scenario">
          <ArchitectureGraph
            modules={ARCHITECTURE_MODULES}
            edges={ARCHITECTURE_EDGES}
            moduleStates={snapshot.moduleStates}
            activeModuleId={snapshot.currentStep?.activeModuleId ?? null}
            selectedModuleId={null}
            activeFlows={snapshot.activeFlows}
            onSelectModule={() => {}}
          />
        </div>

        <div className="scenario-sidebar">
          {/* Current step */}
          {snapshot.currentStep ? (
            <div className="step-card">
              <div className="step-card__badge">Step {stepIndex + 1}</div>
              <h3>{snapshot.currentStep.title}</h3>
              <p>{snapshot.currentStep.explanation}</p>
              <div className="step-card__flows">
                {snapshot.currentStep.flows.map((f) => (
                  <span key={f.id} className={`flow-chip flow-chip--${f.type}`}>
                    {f.type}: {moduleNameById[f.from]} → {moduleNameById[f.to]}
                  </span>
                ))}
              </div>
              <div className="step-card__logs">
                {snapshot.currentStep.logs.map((log, i) => (
                  <code key={i}>{log}</code>
                ))}
              </div>
            </div>
          ) : (
            <div className="step-card step-card--empty">
              <p>Press <strong>Start</strong> to begin the simulation</p>
            </div>
          )}

          {/* Timeline */}
          <div className="mini-timeline">
            <h4>Execution Timeline</h4>
            <div className="mini-timeline__steps">
              {scenario.steps.map((s, i) => (
                <button
                  key={s.id}
                  className={`mini-timeline__dot ${i <= stepIndex ? "mini-timeline__dot--done" : ""} ${i === stepIndex ? "mini-timeline__dot--current" : ""}`}
                  onClick={() => { setHasStarted(true); setIsPlaying(false); setStepIndex(i); }}
                  title={s.title}
                >
                  <span>{i + 1}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Trace */}
          {snapshot.trace.length > 0 && (
            <div className="trace-mini">
              <h4>Request Trace</h4>
              <div className="trace-mini__path">
                {snapshot.trace.map((id, i) => (
                  <span key={`${id}-${i}`} className="trace-mini__chip">
                    {moduleNameById[id]}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ScenariosPage;
