import { formatOffsetTime } from "../engine/simulator";
import type { SimulationStep, TimelineEntry } from "../types";

interface TimelinePanelProps {
  requestText: string;
  currentStep: SimulationStep | null;
  timeline: TimelineEntry[];
  trace: string[];
  moduleNameById: Record<string, string>;
  totalSteps: number;
}

const TimelinePanel = ({
  requestText,
  currentStep,
  timeline,
  trace,
  moduleNameById,
  totalSteps,
}: TimelinePanelProps) => {
  return (
    <section className="timeline-panel">
      <div className="timeline-top">
        <div>
          <h2>Execution Timeline</h2>
          <p className="timeline-request">Current request: {requestText || "(empty)"}</p>
        </div>
        <div className="step-indicator">
          Step {currentStep ? timeline.length : 0} / {totalSteps}
        </div>
      </div>

      {currentStep ? (
        <div className="current-step-card">
          <h3>{currentStep.title}</h3>
          <p>{currentStep.explanation}</p>
          <div className="flow-tags">
            {currentStep.flows.map((flow) => (
              <span key={flow.id} className={`flow-tag flow-tag--${flow.type}`}>
                {flow.type}: {moduleNameById[flow.from]} {" -> "} {moduleNameById[flow.to]} ({flow.label})
              </span>
            ))}
          </div>
        </div>
      ) : (
        <p className="panel-placeholder">
          Start a simulation to view step-by-step execution, event logs, and flow transitions.
        </p>
      )}

      <div className="timeline-columns">
        <div className="timeline-events">
          <h3>Events / Logs</h3>
          {timeline.length === 0 ? (
            <p className="panel-placeholder">No events yet.</p>
          ) : (
            <ul>
              {timeline.map((entry) => (
                <li key={entry.step.id}>
                  <div className="timeline-event-head">
                    <span>{formatOffsetTime(entry.offsetMs)}</span>
                    <span>{moduleNameById[entry.step.activeModuleId]}</span>
                  </div>
                  <p>{entry.step.title}</p>
                  <div className="event-logs">
                    {entry.step.logs.map((log, index) => (
                      <code key={`${entry.step.id}-log-${index}`}>{log}</code>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="trace-view">
          <h3>Request Trace</h3>
          {trace.length === 0 ? (
            <p className="panel-placeholder">No trace yet.</p>
          ) : (
            <div className="trace-path">
              {trace.map((moduleId, index) => (
                <span key={`${moduleId}-${index}`} className="trace-chip">
                  {index + 1}. {moduleNameById[moduleId]}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default TimelinePanel;

