import clsx from "clsx";
import type { NodeProps } from "reactflow";
import { STATUS_COLORS, STATUS_LABELS } from "../data/modules";
import type { ModuleRuntimeStatus } from "../types";

export interface ModuleNodeData {
  label: string;
  status: ModuleRuntimeStatus;
  isActive: boolean;
  isSelected: boolean;
}

const ModuleNode = ({ data }: NodeProps<ModuleNodeData>) => {
  return (
    <div
      className={clsx(
        "module-node",
        `module-node--${data.status}`,
        data.isActive && "module-node--active",
        data.isSelected && "module-node--selected",
      )}
    >
      <div className="module-node__title">{data.label}</div>
      <div className="module-node__status">
        <span
          className="module-node__status-dot"
          style={{ backgroundColor: STATUS_COLORS[data.status] }}
        />
        <span>{STATUS_LABELS[data.status]}</span>
      </div>
    </div>
  );
};

export default ModuleNode;
