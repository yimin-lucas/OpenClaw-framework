import { STATUS_COLORS, STATUS_LABELS } from "../data/modules";
import type { ModuleRuntimeStatus } from "../types";

const statusOrder: ModuleRuntimeStatus[] = [
  "idle",
  "activated",
  "processing",
  "calling_dependency",
  "waiting",
  "success",
  "failed",
];

const StateLegend = () => {
  return (
    <div className="state-legend">
      <h3>State Legend</h3>
      <div className="legend-items">
        {statusOrder.map((status) => (
          <div key={status} className="legend-item">
            <span className="legend-dot" style={{ backgroundColor: STATUS_COLORS[status] }} />
            <span>{STATUS_LABELS[status]}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StateLegend;
