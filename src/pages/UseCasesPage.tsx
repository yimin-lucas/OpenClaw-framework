import { useState } from "react";
import { ARCHITECTURE_MODULES } from "../data/modules";
import { USE_CASES } from "../data/usecases";
import type { UseCase } from "../types";

const moduleNameById = Object.fromEntries(ARCHITECTURE_MODULES.map((m) => [m.id, m.name]));

const UseCasesPage = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = USE_CASES.find((u) => u.id === selectedId) ?? null;

  return (
    <div className="page page--usecases">
      <div className="page-header">
        <div>
          <h1>Use Case Gallery</h1>
          <p className="page-subtitle">
            See how real-world applications use OpenClaw. Each example maps a business
            workflow to the architecture — showing exactly which modules are involved at every step.
          </p>
        </div>
      </div>

      <div className="usecase-grid">
        {USE_CASES.map((uc) => (
          <button
            key={uc.id}
            className={`usecase-card ${selectedId === uc.id ? "usecase-card--active" : ""}`}
            onClick={() => setSelectedId(selectedId === uc.id ? null : uc.id)}
          >
            <div className="usecase-card__industry">{uc.industry}</div>
            <h3>{uc.title}</h3>
            <p>{uc.summary}</p>
          </button>
        ))}
      </div>

      {selected && <UseCaseDetail useCase={selected} />}
    </div>
  );
};

const UseCaseDetail = ({ useCase }: { useCase: UseCase }) => (
  <div className="usecase-detail">
    <h2>{useCase.title}</h2>
    <p className="usecase-detail__summary">{useCase.summary}</p>

    <section className="usecase-section">
      <h3>Business Workflow</h3>
      <div className="workflow-steps">
        {useCase.businessWorkflow.map((step, i) => (
          <div key={i} className="workflow-step">
            <div className="workflow-step__num">{i + 1}</div>
            <p>{step}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="usecase-section">
      <h3>Architecture Mapping</h3>
      <p className="usecase-section__hint">
        Each business step maps to specific OpenClaw modules:
      </p>
      <div className="arch-mapping">
        {useCase.architectureMapping.map((mapping, i) => (
          <div key={i} className="mapping-row">
            <div className="mapping-row__step">
              <span className="mapping-row__num">{i + 1}</span>
              {mapping.step}
            </div>
            <div className="mapping-row__modules">
              {mapping.modules.map((mId) => (
                <span key={mId} className="mapping-module-chip">
                  {moduleNameById[mId] || mId}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>

    <section className="usecase-section">
      <h3>Sample Output</h3>
      <div className="sample-output">
        <p>{useCase.sampleOutput}</p>
      </div>
    </section>
  </div>
);

export default UseCasesPage;
