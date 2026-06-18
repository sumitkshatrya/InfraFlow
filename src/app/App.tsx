import { useEffect, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { GraphCanvas } from '../components/graph/GraphCanvas';
import type { ReactFlowInstance } from 'reactflow';
import { LeftRail } from '../components/layout/LeftRail';
import { TopNav } from '../components/layout/TopNav';
import { AppsList } from '../components/apps/AppsList';
import { NodeInspector } from '../components/inspector/NodeInspector';
import { useUIStore } from '../store/uiStore';
import { fetchAppGraph } from '../services/api';
import type { AppGraphPayload } from '../types';

const defaultGraph: AppGraphPayload = {
  nodes: [],
  edges: []
};

export default function App() {
  const selectedAppId = useUIStore((state) => state.selectedAppId);
  const activeRailItem = useUIStore((state) => state.activeRailItem);
  const isMobilePanelOpen = useUIStore((state) => state.isMobilePanelOpen);
  const setMobilePanelOpen = useUIStore((state) => state.setMobilePanelOpen);
  const resetSelection = useUIStore((state) => state.resetSelection);

  const { data, isLoading, isError, error, refetch } = useQuery<AppGraphPayload, Error>({
    queryKey: ['graph', selectedAppId],
    queryFn: async () => fetchAppGraph(selectedAppId!),
    enabled: Boolean(selectedAppId),
    retry: 2,
    staleTime: 1000 * 60,
    gcTime: 1000 * 60 * 5
  });

  const [currentGraph, setCurrentGraph] = useState<AppGraphPayload>(defaultGraph);
  const [graphInstance, setGraphInstance] = useState<ReactFlowInstance | null>(null);

  useEffect(() => {
    if (data) {
      setCurrentGraph(data);
      resetSelection();
    }
    if (!selectedAppId) {
      setCurrentGraph(defaultGraph);
    }
  }, [data, selectedAppId, resetSelection]);

  const graph = useMemo(() => (selectedAppId ? currentGraph : defaultGraph), [currentGraph, selectedAppId]);
  const isGraphLoading = activeRailItem === 'Graph' && selectedAppId && isLoading && !data && !graph.nodes.length;
  const graphErrorMessage = isError ? error.message : null;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-[1800px] flex-col gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <TopNav
          onFitView={() => {
            graphInstance?.fitView({ padding: 0.1 });
          }}
          onAddNode={() => {
            if (!selectedAppId) return;
            const nodeId = `node-${Date.now()}`;
            const newNode: AppGraphPayload['nodes'][number] = {
              id: nodeId,
              position: { x: 360, y: 320 },
              data: {
                id: nodeId,
                name: 'New Service',
                status: 'Healthy' as const,
                value: 40,
                description: 'Newly added node for the service graph.'
              },
              type: 'service'
            };
            setCurrentGraph((prev) => ({
              nodes: [...prev.nodes, newNode],
              edges: prev.edges
            }));
          }}
          onProductClick={() => useUIStore.setState({ activeRailItem: 'Dashboard' })}
        />

        <div className="grid flex-1 gap-4 xl:grid-cols-[92px_minmax(0,1fr)_420px]">
          <LeftRail />

          <main className="relative min-h-[calc(100vh-170px)] overflow-hidden rounded-[2rem] border border-slate-800 bg-slate-950/90 p-4 shadow-panel md:p-6">
            {activeRailItem === 'Dashboard' ? (
              <div className="flex h-full flex-col justify-between gap-6 rounded-[1.75rem] border border-slate-800 bg-slate-950/95 p-8">
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Dashboard</p>
                  <h2 className="mt-3 text-3xl font-semibold text-white">Project overview</h2>
                  <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400">
                    Review your selected app, graph health, and service metrics from one place.
                  </p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6">
                    <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Selected app</p>
                    <p className="mt-4 text-2xl font-semibold text-white">{selectedAppId ?? 'None'}</p>
                  </div>
                  <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6">
                    <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Nodes</p>
                    <p className="mt-4 text-2xl font-semibold text-white">{graph.nodes.length}</p>
                  </div>
                  <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6">
                    <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Edges</p>
                    <p className="mt-4 text-2xl font-semibold text-white">{graph.edges.length}</p>
                  </div>
                  <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6">
                    <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Status</p>
                    <p className="mt-4 text-2xl font-semibold text-white">{selectedAppId ? 'Ready' : 'Idle'}</p>
                  </div>
                </div>
              </div>
            ) : activeRailItem === 'Services' ? (
              <div className="space-y-6 rounded-[1.75rem] border border-slate-800 bg-slate-950/95 p-8">
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Services</p>
                  <h2 className="mt-3 text-3xl font-semibold text-white">Service inventory</h2>
                </div>
                {selectedAppId ? (
                  <div className="grid gap-4 md:grid-cols-2">
                    {graph.nodes.map((node) => (
                      <div key={node.id} className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6">
                        <p className="text-sm uppercase tracking-[0.24em] text-slate-500">{node.data.name}</p>
                        <p className="mt-3 text-xl font-semibold text-white">{node.data.status}</p>
                        <p className="mt-2 text-sm text-slate-400">{node.data.description}</p>
                        <div className="mt-4 flex items-center justify-between text-sm text-slate-300">
                          <span>Load</span>
                          <span>{node.data.value}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-3xl border border-dashed border-slate-800 bg-slate-950/80 p-8 text-center text-slate-400">
                    Select an app to view its associated services.
                  </div>
                )}
              </div>
            ) : activeRailItem === 'Settings' ? (
              <div className="space-y-6 rounded-[1.75rem] border border-slate-800 bg-slate-950/95 p-8">
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Settings</p>
                  <h2 className="mt-3 text-3xl font-semibold text-white">Application controls</h2>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6">
                    <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Live inspector</p>
                    <p className="mt-3 text-sm text-slate-400">Toggle whether the inspector should remain visible while navigating.</p>
                  </div>
                  <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6">
                    <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Graph mode</p>
                    <p className="mt-3 text-sm text-slate-400">Select an app to automatically open the Graph view and inspect nodes.</p>
                  </div>
                </div>
              </div>
            ) : activeRailItem === 'Graph' ? (
              !selectedAppId ? (
                <div className="flex h-full flex-col items-center justify-center gap-4 rounded-[2rem] border border-dashed border-slate-800 bg-slate-950/75 p-8 text-center">
                  <p className="text-sm uppercase tracking-[0.28em] text-slate-500">No app selected</p>
                  <h2 className="text-3xl font-semibold text-white">Choose an app to start building</h2>
                  <p className="max-w-xl text-sm leading-7 text-slate-400">
                    Apps load graph definitions from the mocked API, and the inspector adapts as you select service nodes.
                  </p>
                </div>
              ) : isGraphLoading ? (
                <div className="flex h-full flex-col items-center justify-center gap-4 rounded-[2rem] border border-slate-800 bg-slate-950/80 p-8 text-center">
                  <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Loading graph</p>
                  <h2 className="text-3xl font-semibold text-white">Fetching service relationships</h2>
                  <p className="max-w-xl text-sm leading-7 text-slate-400">
                    The selected app is loading its graph payload. This should only take a moment.
                  </p>
                </div>
              ) : graphErrorMessage ? (
                <div className="flex h-full flex-col items-center justify-center gap-4 rounded-[2rem] border border-rose-500/20 bg-rose-500/5 p-8 text-center">
                  <p className="text-sm uppercase tracking-[0.28em] text-rose-300">Graph unavailable</p>
                  <h2 className="text-3xl font-semibold text-white">We couldn't load this graph</h2>
                  <p className="max-w-xl text-sm leading-7 text-rose-100/80">{graphErrorMessage}</p>
                  <button
                    type="button"
                    onClick={() => refetch()}
                    className="rounded-full bg-rose-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-rose-400"
                  >
                    Retry
                  </button>
                </div>
              ) : (
                <GraphCanvas
                  graph={graph}
                  onNodesChange={(nodes) => setCurrentGraph((prev) => ({ ...prev, nodes }))}
                  onEdgesChange={(edges) => setCurrentGraph((prev) => ({ ...prev, edges }))}
                  onNodeClick={() => undefined}
                  onInit={(instance) => setGraphInstance(instance)}
                />
              )
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-4 rounded-[2rem] border border-dashed border-slate-800 bg-slate-950/75 p-8 text-center">
                <p className="text-sm uppercase tracking-[0.28em] text-slate-500">No view selected</p>
                <h2 className="text-3xl font-semibold text-white">Select a navigation option</h2>
                <p className="max-w-xl text-sm leading-7 text-slate-400">
                  Use the left sidebar to navigate between Dashboard, Graph, Services, and Settings.
                </p>
              </div>
            )}
          </main>

          <aside className="hidden xl:block">
            <div className="space-y-4">
              <div className="rounded-[2rem] border border-slate-800 bg-slate-950/95 p-5 shadow-panel">
                <AppsList />
              </div>
              <div className="rounded-[2rem] border border-slate-800 bg-slate-950/95 p-5 shadow-panel">
                <NodeInspector />
              </div>
            </div>
          </aside>
        </div>

        {isMobilePanelOpen && (
          <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/60 p-4 backdrop-blur-sm sm:items-center">
            <div className="w-full max-w-xl rounded-[2rem] border border-slate-800 bg-slate-950/98 p-5 shadow-panel sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-lg font-semibold text-white">Inspector</h2>
                <button
                  type="button"
                  onClick={() => setMobilePanelOpen(false)}
                  className="rounded-full border border-slate-800 bg-slate-900 px-3 py-2 text-sm text-slate-300"
                >
                  Close
                </button>
              </div>
              <div className="mt-5 space-y-4">
                <AppsList />
                <NodeInspector />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
