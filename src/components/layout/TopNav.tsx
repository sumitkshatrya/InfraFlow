import { useMemo } from 'react';
import { Plus, Settings2, Sparkles, UserCircle2 } from 'lucide-react';
import { useUIStore } from '../../store/uiStore';

const actionItems = [
  { id: 'fit', label: 'Fit View', icon: Sparkles },
  { id: 'inspect', label: 'Toggle Inspector', icon: Settings2 },
  { id: 'add', label: 'Add Node', icon: Plus }
] as const;

export type TopNavProps = {
  onFitView: () => void;
  onAddNode: () => void;
  onProductClick: () => void;
};

export function TopNav({ onFitView, onAddNode, onProductClick }: TopNavProps) {
  const setMobilePanelOpen = useUIStore((state) => state.setMobilePanelOpen);
  const selectedNodeId = useUIStore((state) => state.selectedNodeId);

  const selectedLabel = useMemo(
    () => (selectedNodeId ? `Inspecting ${selectedNodeId}` : 'No node selected'),
    [selectedNodeId]
  );

  return (
    <header className="flex items-center justify-between gap-4 border-b border-slate-800 bg-slate-950/95 px-4 py-3 shadow-sm backdrop-blur-md md:px-6">
      <div className="flex items-center gap-3 text-slate-100">
        <div className="grid h-11 w-11 place-items-center rounded-2xl bg-slate-800 text-sky-300 shadow-inner shadow-slate-950/50">
          <Sparkles className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500">App Graph Builder</p>
          <h1 className="text-xl font-semibold">ReactFlow Canvas</h1>
        </div>
      </div>

      <div className="flex flex-1 flex-col items-end gap-2 sm:flex-row sm:items-center sm:justify-end">
        <div className="hidden sm:flex items-center gap-2 rounded-full bg-slate-900 border border-slate-800 px-3 py-2 text-slate-300">
          <span className="text-[0.82rem] text-slate-400">{selectedLabel}</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onFitView}
            className="rounded-full border border-slate-700 bg-slate-900 px-3 py-2 text-sm font-medium text-slate-200 transition hover:border-slate-600 hover:bg-slate-800"
          >
            Fit View
          </button>
          <button
            type="button"
            onClick={() => setMobilePanelOpen(true)}
            className="rounded-full border border-slate-700 bg-slate-900 px-3 py-2 text-sm font-medium text-slate-200 transition hover:border-slate-600 hover:bg-slate-800"
          >
            Toggle Inspector
          </button>
          <button
            type="button"
            onClick={onAddNode}
            className="rounded-full bg-sky-500 px-3 py-2 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
          >
            Add Node
          </button>
          <button
            type="button"
            onClick={onProductClick}
            className="rounded-full border border-slate-700 bg-slate-900 px-3 py-2 text-sm font-medium text-slate-200 transition hover:border-slate-600 hover:bg-slate-800"
          >
            Product
          </button>
        </div>
      </div>
    </header>
  );
}
