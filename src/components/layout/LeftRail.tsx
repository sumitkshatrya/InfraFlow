import { LayoutGrid, Package, PieChart, Settings } from 'lucide-react';
import { useUIStore } from '../../store/uiStore';

const navItems = [
  { id: 'Dashboard', label: 'Dashboard', icon: LayoutGrid },
  { id: 'Graph', label: 'Graph', icon: Package },
  { id: 'Services', label: 'Services', icon: PieChart },
  { id: 'Settings', label: 'Settings', icon: Settings }
] as const;

export function LeftRail() {
  const activeRailItem = useUIStore((state) => state.activeRailItem);
  const setActiveRailItem = useUIStore((state) => state.setActiveRailItem);

  return (
    <nav className="hidden w-20 flex-col rounded-3xl border border-slate-800 bg-slate-950/90 p-3 shadow-panel md:flex">
      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-3xl bg-slate-900 text-sky-400 ring-1 ring-slate-700">
        <span className="font-bold uppercase tracking-[0.32em] text-slate-100">NF</span>
      </div>
      <div className="flex flex-col gap-3">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeRailItem === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveRailItem(item.id)}
              className={`group relative flex h-14 w-14 items-center justify-center rounded-3xl border transition ${
                isActive
                  ? 'border-sky-400 bg-sky-500/10 text-sky-300 shadow-[0_0_0_1px_rgba(56,189,248,0.3)]'
                  : 'border-slate-800 bg-slate-900 text-slate-400 hover:border-slate-700 hover:bg-slate-800'
              }`}
              aria-label={item.label}
            >
              <Icon className="h-6 w-6" />
              <span className="pointer-events-none absolute -right-28 hidden rounded-md bg-slate-950/95 px-3 py-2 text-xs text-slate-100 shadow-lg group-hover:block">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
