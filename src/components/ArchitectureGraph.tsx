import { useMemo } from "react";
import ReactFlow, {
  Background,
  Controls,
  MarkerType,
  MiniMap,
  type Edge,
  type Node,
} from "reactflow";
import type {
  ArchitectureEdge,
  ArchitectureModule,
  FlowTransition,
  ModuleRuntimeStatus,
} from "../types";
import ModuleNode, { type ModuleNodeData } from "./ModuleNode";

interface ArchitectureGraphProps {
  modules: ArchitectureModule[];
  edges: ArchitectureEdge[];
  moduleStates: Record<string, ModuleRuntimeStatus>;
  activeModuleId: string | null;
  selectedModuleId: string | null;
  activeFlows: FlowTransition[];
  onSelectModule: (moduleId: string) => void;
  onHoverModule?: (moduleId: string | null) => void;
}

const flowColors: Record<string, string> = {
  data: "#2d7ff9",
  control: "#f08c2e",
  state: "#2aa96b",
};

const ArchitectureGraph = ({
  modules,
  edges,
  moduleStates,
  activeModuleId,
  selectedModuleId,
  activeFlows,
  onSelectModule,
  onHoverModule,
}: ArchitectureGraphProps) => {
  const nodeTypes = useMemo(() => ({ moduleNode: ModuleNode }), []);

  const nodes = useMemo<Node<ModuleNodeData>[]>(
    () =>
      modules.map((module) => ({
        id: module.id,
        type: "moduleNode",
        position: module.position,
        data: {
          label: module.name,
          status: moduleStates[module.id] ?? "idle",
          isActive: activeModuleId === module.id,
          isSelected: selectedModuleId === module.id,
        },
      })),
    [activeModuleId, moduleStates, modules, selectedModuleId],
  );

  const activeFlowMap = useMemo(() => {
    const map = new Map<string, FlowTransition>();
    activeFlows.forEach((flow) => {
      map.set(`${flow.from}->${flow.to}`, flow);
    });
    return map;
  }, [activeFlows]);

  const graphEdges = useMemo<Edge[]>(
    () =>
      edges.map((edge) => {
        const key = `${edge.source}->${edge.target}`;
        const activeFlow = activeFlowMap.get(key);
        const activeColor = activeFlow ? flowColors[activeFlow.type] : "#718096";

        return {
          id: edge.id,
          source: edge.source,
          target: edge.target,
          label: activeFlow?.label ?? edge.label,
          animated: Boolean(activeFlow),
          style: {
            stroke: activeColor,
            strokeWidth: activeFlow ? 3 : 1.3,
            opacity: activeFlow ? 1 : 0.45,
          },
          labelStyle: {
            fill: activeColor,
            fontSize: 11,
            fontWeight: 600,
          },
          markerEnd: {
            type: MarkerType.ArrowClosed,
            width: 14,
            height: 14,
            color: activeColor,
          },
          type: "smoothstep",
        };
      }),
    [activeFlowMap, edges],
  );

  return (
    <div className="architecture-graph">
      <ReactFlow
        nodes={nodes}
        edges={graphEdges}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        onNodeClick={(_, node) => onSelectModule(node.id)}
        onNodeMouseEnter={(_, node) => onHoverModule?.(node.id)}
        onNodeMouseLeave={() => onHoverModule?.(null)}
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable
        proOptions={{ hideAttribution: true }}
      >
        <Background color="#ced6e1" gap={24} size={1.2} />
        <Controls position="bottom-left" showInteractive={false} />
        <MiniMap
          pannable
          zoomable
          className="architecture-minimap"
          nodeStrokeColor={(node) => {
            const status = (node.data as ModuleNodeData).status;
            return status === "failed" ? "#d13438" : "#2f3e57";
          }}
          nodeColor={(node) => {
            const status = (node.data as ModuleNodeData).status;
            if (status === "success") {
              return "#2aa96b";
            }
            if (status === "failed") {
              return "#d13438";
            }
            if (status === "processing") {
              return "#f08c2e";
            }
            return "#c5cfdd";
          }}
        />
      </ReactFlow>
    </div>
  );
};

export default ArchitectureGraph;
