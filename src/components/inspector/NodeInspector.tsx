import { useMemo } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useUIStore } from '../../store/uiStore';
import type { AppGraphNode } from '../../types';

const runtimeMetrics = {
  CPU: '48%',
  Memory: '62%',
  Requests: '12/ms'
};

export function NodeInspector() {
  const selectedNodeId = useUIStore((state) => state.selectedNodeId);
  const activeInspectorTab = useUIStore((state) => state.activeInspectorTab);
  const setActiveInspectorTab = useUIStore((state) => state.setActiveInspectorTab);
  const selectedAppId = useUIStore((state) => state.selectedAppId);

  const graph = useQueryClient().getQueryData<{ nodes: AppGraphNode[] }>(['graph', selectedAppId ?? '']);
  const node = useMemo(
    () => graph?.nodes.find((entry) => entry.id === selectedNodeId) as AppGraphNode | undefined,
    [graph, selectedNodeId]
  );

  if (!selectedNodeId || !node) {
    return (
      <div className="rounded-[2rem] border border-slate-800 bg-slate-950/95 p-6 text-slate-400 shadow-panel">
        <h2 className="text-base font-semibold text-white">Node inspector</h2>
        <p className="mt-3 text-sm leading-6">Select a service node on the canvas to view details and edit configuration.</p>
      </div>
    );
  }

  return (
    <div className="rounded-[2rem] border border-slate-800 bg-slate-950/95 p-6 shadow-panel">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm uppercase tracking-[0.22em] text-slate-500">Node inspector</p>
          <h2 className="text-2xl font-semibold text-white">{node.data.name}</h2>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] ${
            node.data.status === 'Healthy'
              ? 'bg-emerald-500/10 text-emerald-300'
              : node.data.status === 'Degraded'
              ? 'bg-amber-500/10 text-amber-300'
              : 'bg-rose-500/10 text-rose-300'
          }`}
        >
          {node.data.status}
        </span>
      </div>

      <div className="mt-6 flex items-center gap-3 rounded-3xl border border-slate-800 bg-slate-900/80 p-2">
        {['Config', 'Runtime'].map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveInspectorTab(tab as 'Config' | 'Runtime')}
            className={`flex-1 rounded-2xl px-4 py-3 text-sm font-medium transition ${
              activeInspectorTab === tab
                ? 'bg-slate-950 text-white shadow-inner shadow-slate-950/20'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeInspectorTab === 'Config' ? (
        <div className="mt-6 space-y-5">
          <div className="space-y-2 rounded-3xl border border-slate-800 bg-slate-900/80 p-4">
            <label htmlFor="node-name" className="text-sm font-medium text-slate-300">
              Node Name
            </label>
            <input
              id="node-name"
              value={node.data.name}
              onChange={() => undefined}
              className="w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-100 outline-none"
              readOnly
            />
          </div>
          <div className="space-y-2 rounded-3xl border border-slate-800 bg-slate-900/80 p-4">
            <label htmlFor="node-description" className="text-sm font-medium text-slate-300">
              Description
            </label>
            <textarea
              id="node-description"
              value={node.data.description}
              onChange={() => undefined}
              className="min-h-[120px] w-full resize-none rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-100 outline-none"
              readOnly
            />
          </div>
          <div className="space-y-3 rounded-3xl border border-slate-800 bg-slate-900/80 p-4">
            <div className="flex items-center justify-between text-sm text-slate-400">
              <span>Load target</span>
              <span>{node.data.value}%</span>
            </div>
            <progress
              className="h-2 w-full appearance-none rounded-full bg-slate-800 accent-sky-400"
              value={node.data.value}
              max={100}
            />
          </div>
        </div>
      ) : (
        <div className="mt-6 space-y-4 rounded-3xl border border-slate-800 bg-slate-900/80 p-5">
          {Object.entries(runtimeMetrics).map(([metric, value]) => (
            <div key={metric} className="flex items-center justify-between gap-3 text-sm text-slate-100">
              <span>{metric}</span>
              <span className="rounded-full bg-slate-950 px-3 py-1 text-slate-300">{value}</span>
            </div>
          ))}
          <div className="rounded-3xl bg-slate-950/70 p-4 text-sm text-slate-400">
            Live monitoring data is mocked for preview. Use the Graph canvas to inspect node relationships and service health.
          </div>
        </div>
      )}
    </div>
  );
}
