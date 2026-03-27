import { useMemo, useState } from "react";
import ArchitectureGraph from "../components/ArchitectureGraph";
import { ARCHITECTURE_EDGES, ARCHITECTURE_MODULES } from "../data/modules";
import { GUIDED_STEPS } from "../data/guided";
import type { PageId } from "../types";

interface LearnPageProps {
  onNavigate: (page: PageId) => void;
}

const LearnPage = ({ onNavigate }: LearnPageProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const step = GUIDED_STEPS[currentIndex];
  const progress = ((currentIndex + 1) / GUIDED_STEPS.length) * 100;

  const highlightStates = useMemo(() => {
    const states: Record<string, "idle" | "activated"> = {};
    ARCHITECTURE_MODULES.forEach((m) => {
      states[m.id] = step.highlightModules.includes(m.id) ? "activated" : "idle";
    });
    return states;
  }, [step]);

  const isFirst = currentIndex === 0;
  const isLast = currentIndex === GUIDED_STEPS.length - 1;

  return (
    <div className="page page--learn">
      <div className="page-header">
        <div>
          <h1>Guided Learning</h1>
          <p className="page-subtitle">
            New to OpenClaw? Follow this step-by-step walkthrough to understand every
            part of the architecture in plain, simple language.
          </p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="learn-progress">
        <div className="learn-progress__bar">
          <div className="learn-progress__fill" style={{ width: `${progress}%` }} />
        </div>
        <span className="learn-progress__label">
          Step {currentIndex + 1} of {GUIDED_STEPS.length}
        </span>
      </div>

      <div className="learn-layout">
        {/* Lesson card */}
        <div className="lesson-card">
          <h2>{step.title}</h2>
          <p className="lesson-card__content">{step.content}</p>
          {step.tip && (
            <div className="lesson-card__tip">
              <strong>💡 Tip:</strong> {step.tip}
            </div>
          )}
          <div className="lesson-card__nav">
            <button
              className="btn btn--outline"
              disabled={isFirst}
              onClick={() => setCurrentIndex((i) => i - 1)}
            >
              ← Previous
            </button>
            {isLast ? (
              <button className="btn btn--primary" onClick={() => onNavigate("scenarios")}>
                Try Scenarios →
              </button>
            ) : (
              <button className="btn btn--primary" onClick={() => setCurrentIndex((i) => i + 1)}>
                Next →
              </button>
            )}
          </div>
        </div>

        {/* Architecture view with highlights */}
        <div className="graph-pane graph-pane--learn">
          <ArchitectureGraph
            modules={ARCHITECTURE_MODULES}
            edges={ARCHITECTURE_EDGES}
            moduleStates={highlightStates}
            activeModuleId={step.highlightModules[0] ?? null}
            selectedModuleId={null}
            activeFlows={[]}
            onSelectModule={() => {}}
          />
        </div>
      </div>

      {/* Step navigator dots */}
      <div className="learn-steps">
        {GUIDED_STEPS.map((s, i) => (
          <button
            key={s.id}
            className={`learn-step-dot ${i === currentIndex ? "learn-step-dot--active" : ""} ${i < currentIndex ? "learn-step-dot--done" : ""}`}
            onClick={() => setCurrentIndex(i)}
            title={s.title}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default LearnPage;
