import { useMemo, useState } from "react";
import ArchitectureGraph from "../components/ArchitectureGraph";
import { ARCHITECTURE_EDGES, ARCHITECTURE_MODULES } from "../data/modules";
import type { ArchitectureModule, ViewLayer } from "../types";

const ExplorerPage = () => {
  const [selectedModuleId, setSelectedModuleId] = useState<string | null>(null);
  const [hoveredModuleId, setHoveredModuleId] = useState<string | null>(null);
  const [viewLayer, setViewLayer] = useState<ViewLayer>("high-level");

  const selectedModule = ARCHITECTURE_MODULES.find((m) => m.id === selectedModuleId) ?? null;
  const hoveredModule = ARCHITECTURE_MODULES.find((m) => m.id === hoveredModuleId) ?? null;

  const filteredModules = useMemo(() => {
    if (viewLayer === "high-level") {
      return ARCHITECTURE_MODULES.filter((m) => m.category === "core");
    }
    return ARCHITECTURE_MODULES;
  }, [viewLayer]);

  const filteredEdges = useMemo(() => {
    const moduleIds = new Set(filteredModules.map((m) => m.id));
    return ARCHITECTURE_EDGES.filter((e) => moduleIds.has(e.source) && moduleIds.has(e.target));
  }, [filteredModules]);

  const idleStates = useMemo(
    () => Object.fromEntries(ARCHITECTURE_MODULES.map((m) => [m.id, "idle" as const])),
    [],
  );

  return (
    <div className="page page--explorer">
      <div className="page-header">
        <div>
          <h1>Architecture Explorer</h1>
          <p className="page-subtitle">
            Explore OpenClaw's modular architecture. Hover over modules for a quick preview,
            click to see full details. Switch views to see different levels of abstraction.
          </p>
        </div>
        <div className="view-switcher">
          <button
            className={`btn btn--sm ${viewLayer === "high-level" ? "btn--primary" : "btn--outline"}`}
            onClick={() => setViewLayer("high-level")}
          >
            High-Level
          </button>
          <button
            className={`btn btn--sm ${viewLayer === "detailed" ? "btn--primary" : "btn--outline"}`}
            onClick={() => setViewLayer("detailed")}
          >
            Detailed
          </button>
        </div>
      </div>

      {/* Hover tooltip */}
      {hoveredModule && !selectedModuleId && (
        <div className="hover-tooltip">
          <h4>{hoveredModule.name}</h4>
          <p>{hoveredModule.shortDescription}</p>
          <span className="hover-tooltip__hint">Click for full details</span>
        </div>
      )}

      <div className="explorer-layout">
        <div className="graph-pane">
          <ArchitectureGraph
            modules={filteredModules}
            edges={filteredEdges}
            moduleStates={idleStates}
            activeModuleId={null}
            selectedModuleId={selectedModuleId}
            activeFlows={[]}
            onSelectModule={setSelectedModuleId}
            onHoverModule={setHoveredModuleId}
          />
        </div>

        <aside className="explorer-detail">
          {selectedModule ? (
            <ModuleDetail module={selectedModule} onClose={() => setSelectedModuleId(null)} />
          ) : (
            <div className="explorer-detail__empty">
              <div className="explorer-detail__icon">&#128269;</div>
              <h3>Select a Module</h3>
              <p>Click any module in the diagram to see its purpose, inputs, outputs, dependencies, and potential failure points.</p>
            </div>
          )}
        </aside>
      </div>

      {/* Module catalog below */}
      <section className="module-catalog">
        <h2 className="section-title">All Modules</h2>
        <div className="catalog-grid">
          {ARCHITECTURE_MODULES.map((m) => (
            <button
              key={m.id}
              className={`catalog-card ${selectedModuleId === m.id ? "catalog-card--active" : ""}`}
              onClick={() => setSelectedModuleId(m.id)}
            >
              <div className={`catalog-card__badge catalog-card__badge--${m.category}`}>
                {m.category}
              </div>
              <h4>{m.name}</h4>
              <p>{m.shortDescription}</p>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};

const ModuleDetail = ({ module, onClose }: { module: ArchitectureModule; onClose: () => void }) => (
  <div className="module-detail">
    <div className="module-detail__header">
      <h2>{module.name}</h2>
      <button className="btn btn--sm btn--ghost" onClick={onClose}>&#10005;</button>
    </div>
    <div className={`module-detail__badge module-detail__badge--${module.category}`}>
      {module.category}
    </div>

    <section>
      <h3>Purpose</h3>
      <p>{module.purpose}</p>
    </section>

    <section>
      <h3>Inputs</h3>
      <ul>{module.inputs.map((i) => <li key={i}>{i}</li>)}</ul>
    </section>

    <section>
      <h3>Outputs</h3>
      <ul>{module.outputs.map((o) => <li key={o}>{o}</li>)}</ul>
    </section>

    <section>
      <h3>Failure Points</h3>
      <ul>{module.failurePoints.map((f) => <li key={f}>{f}</li>)}</ul>
    </section>
  </div>
);

export default ExplorerPage;
