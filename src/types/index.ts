export type AppSummary = {
  id: string;
  name: string;
  description: string;
  owner: string;
};

export type AppNodeData = {
  id: string;
  name: string;
  status: 'Healthy' | 'Degraded' | 'Down';
  value: number;
  description: string;
};

export type AppGraphNode = {
  id: string;
  position: { x: number; y: number };
  data: AppNodeData;
  type: 'service';
};

export type AppGraphEdge = {
  id: string;
  source: string;
  target: string;
  animated?: boolean;
};

export type AppGraphPayload = {
  nodes: AppGraphNode[];
  edges: AppGraphEdge[];
};
