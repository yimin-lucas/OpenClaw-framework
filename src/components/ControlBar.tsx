import type { RequestScenario } from "../types";

interface ControlBarProps {
  scenarios: RequestScenario[];
  selectedScenarioId: string;
  compareScenarioId: string;
  requestText: string;
  speed: number;
  hasStarted: boolean;
  isPlaying: boolean;
  canStepForward: boolean;
  canStepBackward: boolean;
  onScenarioChange: (scenarioId: string) => void;
  onCompareScenarioChange: (scenarioId: string) => void;
  onRequestTextChange: (value: string) => void;
  onStart: () => void;
  onPlayPause: () => void;
  onNext: () => void;
  onPrevious: () => void;
  onReset: () => void;
  onReplay: () => void;
  onSpeedChange: (speed: number) => void;
}

const speedOptions = [0.5, 1, 1.5, 2];

const ControlBar = ({
  scenarios,
  selectedScenarioId,
  compareScenarioId,
  requestText,
  speed,
  hasStarted,
  isPlaying,
  canStepForward,
  canStepBackward,
  onScenarioChange,
  onCompareScenarioChange,
  onRequestTextChange,
  onStart,
  onPlayPause,
  onNext,
  onPrevious,
  onReset,
  onReplay,
  onSpeedChange,
}: ControlBarProps) => {
  return (
    <section className="control-bar">
      <div className="control-grid">
        <label>
          Scenario
          <select
            value={selectedScenarioId}
            onChange={(event) => onScenarioChange(event.target.value)}
          >
            {scenarios.map((scenario) => (
              <option key={scenario.id} value={scenario.id}>
                {scenario.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          Compare Against
          <select
            value={compareScenarioId}
            onChange={(event) => onCompareScenarioChange(event.target.value)}
          >
            {scenarios.map((scenario) => (
              <option key={scenario.id} value={scenario.id}>
                {scenario.name}
              </option>
            ))}
          </select>
        </label>

        <label className="request-input">
          Request / Task
          <input
            type="text"
            value={requestText}
            onChange={(event) => onRequestTextChange(event.target.value)}
            placeholder="Describe the task to simulate"
          />
        </label>
      </div>

      <div className="playback-controls">
        <button type="button" className="btn btn--primary" onClick={onStart}>
          Start
        </button>
        <button type="button" className="btn" onClick={onPlayPause} disabled={!hasStarted}>
          {isPlaying ? "Pause" : "Play"}
        </button>
        <button type="button" className="btn" onClick={onPrevious} disabled={!canStepBackward}>
          Previous
        </button>
        <button type="button" className="btn" onClick={onNext} disabled={!canStepForward}>
          Next
        </button>
        <button type="button" className="btn" onClick={onReplay} disabled={!hasStarted}>
          Replay
        </button>
        <button type="button" className="btn" onClick={onReset}>
          Reset
        </button>

        <label className="speed-control">
          Speed
          <select value={speed} onChange={(event) => onSpeedChange(Number(event.target.value))}>
            {speedOptions.map((option) => (
              <option key={option} value={option}>
                {option}x
              </option>
            ))}
          </select>
        </label>
      </div>
    </section>
  );
};

export default ControlBar;
