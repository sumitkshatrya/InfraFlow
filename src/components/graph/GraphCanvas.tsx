import { memo, useCallback, useEffect, useRef, useState } from 'react';
import ReactFlow, {
  addEdge,
  Background,
  Controls,
  Connection,
  MarkerType,
  Edge,
  MiniMap,
  Node,
  ReactFlowInstance
} from 'reactflow';
import type { AppGraphPayload, AppGraphNode, AppNodeData } from '../../types';
import { ServiceNode } from './ServiceNode';
import { useUIStore } from '../../store/uiStore';

const nodeTypes = { service: ServiceNode };
const defaultEdgeOptions = {
  animated: true,
  type: 'smoothstep',
  style: { stroke: '#38bdf8', strokeWidth: 1.5 },
  markerEnd: {
    type: MarkerType.ArrowClosed,
    width: 18,
    height: 18,
    color: '#38bdf8'
  }
};

export type GraphCanvasProps = {
  graph: AppGraphPayload | undefined;
  onNodesChange: (nodes: AppGraphNode[]) => void;
  onEdgesChange: (edges: Edge[]) => void;
  onNodeClick: (nodeId: string) => void;
  onInit: (instance: ReactFlowInstance) => void;
};

function GraphCanvasComponent({ graph, onNodesChange, onEdgesChange, onNodeClick, onInit }: GraphCanvasProps) {
  const [nodes, setNodes] = useState<Node<AppNodeData>[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [reactFlowInstance, setReactFlowInstance] = useState<ReactFlowInstance | null>(null);
  const selectedNodeId = useUIStore((state) => state.selectedNodeId);
  const setSelectedNodeId = useUIStore((state) => state.setSelectedNodeId);
  const initialized = useRef(false);
  const isApplyingGraphRef = useRef(false);

  // Prevent flicker: when there's no graph payload yet (or during refetch), keep the
  // previous nodes/edges instead of instantly clearing them.
  const isGraphMissing = !graph || !graph.nodes || !graph.edges;

  useEffect(() => {
    if (isGraphMissing) return;

    // Fully replace the graph state when the loaded payload changes.
    isApplyingGraphRef.current = true;
    setNodes(graph!.nodes);
    setEdges(graph!.edges);
    initialized.current = true;
  }, [graph, isGraphMissing]);

  const onConnect = useCallback(
    (connection: Connection) => setEdges((eds) => addEdge(connection, eds)),
    []
  );

  const handleFitView = useCallback(() => {
    if (!reactFlowInstance) return;
    reactFlowInstance.fitView({ padding: 0.1 });
  }, [reactFlowInstance]);

  const onNodeDragStop = useCallback((_: React.MouseEvent, node: Node<AppNodeData> | undefined) => {
    if (!node) return;
    setNodes((current) => current.map((item) => (item.id === node.id ? node : item)));
  }, []);

  const handleDelete = useCallback(
    (event: KeyboardEvent) => {
      if (event.key !== 'Delete' && event.key !== 'Backspace') return;
      if (!selectedNodeId) return;
      setNodes((current) => current.filter((node) => node.id !== selectedNodeId));
      setSelectedNodeId(null);
    },
    [selectedNodeId, setSelectedNodeId]
  );

  useEffect(() => {
    if (!initialized.current) return;
    if (isApplyingGraphRef.current) return;
    onNodesChange(nodes as AppGraphNode[]);
  }, [nodes, onNodesChange]);

  useEffect(() => {
    if (!initialized.current) return;
    if (isApplyingGraphRef.current) {
      isApplyingGraphRef.current = false;
      return;
    }
    onEdgesChange(edges);
  }, [edges, onEdgesChange]);

  useEffect(() => {
    window.addEventListener('keydown', handleDelete);
    return () => window.removeEventListener('keydown', handleDelete);
  }, [handleDelete]);

  useEffect(() => {
    if (!reactFlowInstance) return;
    reactFlowInstance.fitView({ padding: 0.1 });
  }, [reactFlowInstance, nodes, edges]);

  return (
    <div className="absolute inset-0 rounded-[2rem] border border-slate-800 bg-canvas-dots bg-[length:24px_24px] p-0 shadow-panel">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        defaultEdgeOptions={defaultEdgeOptions}
        onConnect={onConnect}
        onNodeDragStop={onNodeDragStop}
        onNodeClick={(_, node) => {
          if (!node) return;
          setSelectedNodeId(node.id);
          onNodeClick(node.id);
        }}
        onSelectionChange={({ nodes: selectedNodes }) => {
          if (!selectedNodes.length) setSelectedNodeId(null);
        }}
        onInit={(instance) => {
          setReactFlowInstance(instance);
          onInit(instance);
        }}
        fitView={false}
        className="h-full w-full rounded-[1.75rem]"
      >
        <Background gap={24} color="rgba(71, 85, 105, 0.22)" />
        <MiniMap
          pannable
          zoomable
          maskColor="rgba(2, 6, 23, 0.7)"
          className="!bg-slate-950/95"
          nodeColor={(node) => (node.data.status === 'Healthy' ? '#22c55e' : node.data.status === 'Degraded' ? '#f59e0b' : '#f43f5e')}
        />
        <Controls showInteractive={false} />
      </ReactFlow>
      <button
        type="button"
        onClick={handleFitView}
        className="absolute right-4 top-4 rounded-full bg-slate-900/90 px-3 py-2 text-sm text-slate-200 shadow-lg backdrop-blur"
      >
        Fit view
      </button>
    </div>
  );
}

export const GraphCanvas = memo(GraphCanvasComponent);
