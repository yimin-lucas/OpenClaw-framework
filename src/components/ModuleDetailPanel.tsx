import { STATUS_LABELS } from "../data/modules";
import type { ArchitectureModule, ModuleRuntimeStatus } from "../types";

interface ModuleDetailPanelProps {
  module: ArchitectureModule | null;
  status: ModuleRuntimeStatus;
  latestNote?: string;
  upstream: ArchitectureModule[];
  downstream: ArchitectureModule[];
}

const ModuleDetailPanel = ({
  module,
  status,
  latestNote,
  upstream,
  downstream,
}: ModuleDetailPanelProps) => {
  if (!module) {
    return (
      <aside className="module-panel">
        <h2>Module Inspector</h2>
        <p className="panel-placeholder">
          Select a module in the graph to inspect responsibilities, dependencies, I/O,
          runtime status, and failure points.
        </p>
      </aside>
    );
  }

  return (
    <aside className="module-panel">
      <h2>{module.name}</h2>
      <div className="status-chip">Current status: {STATUS_LABELS[status]}</div>
      {latestNote ? <p className="module-note">Latest runtime note: {latestNote}</p> : null}

      <section>
        <h3>Purpose</h3>
        <p>{module.purpose}</p>
      </section>

      <section>
        <h3>Inputs</h3>
        <ul>
          {module.inputs.map((input) => (
            <li key={input}>{input}</li>
          ))}
        </ul>
      </section>

      <section>
        <h3>Outputs</h3>
        <ul>
          {module.outputs.map((output) => (
            <li key={output}>{output}</li>
          ))}
        </ul>
      </section>

      <section>
        <h3>Upstream dependencies</h3>
        <ul>
          {upstream.length === 0 ? <li>None</li> : null}
          {upstream.map((item) => (
            <li key={item.id}>{item.name}</li>
          ))}
        </ul>
      </section>

      <section>
        <h3>Downstream dependencies</h3>
        <ul>
          {downstream.length === 0 ? <li>None</li> : null}
          {downstream.map((item) => (
            <li key={item.id}>{item.name}</li>
          ))}
        </ul>
      </section>

      <section>
        <h3>Possible failure points</h3>
        <ul>
          {module.failurePoints.map((failure) => (
            <li key={failure}>{failure}</li>
          ))}
        </ul>
      </section>
    </aside>
  );
};

export default ModuleDetailPanel;
