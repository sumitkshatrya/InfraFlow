import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { fetchApps } from '../../services/api';
import { AppSummary } from '../../types';
import { useUIStore } from '../../store/uiStore';

function AppCard({ app, isActive, onSelect }: { app: AppSummary; isActive: boolean; onSelect: () => void }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`w-full rounded-3xl border p-4 text-left transition ${
        isActive ? 'border-sky-400 bg-slate-900 shadow-[0_0_0_1px_rgba(56,189,248,0.25)]' : 'border-slate-800 bg-slate-950/80 hover:border-slate-700'
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-slate-100">{app.name}</p>
          <p className="mt-1 text-xs text-slate-500">{app.owner}</p>
        </div>
        <div className="rounded-full bg-slate-800 px-3 py-1 text-xs uppercase tracking-[0.18em] text-slate-400">App</div>
      </div>
      <p className="mt-3 text-sm leading-6 text-slate-400">{app.description}</p>
    </button>
  );
}

export function AppsList() {
  const [query, setQuery] = useState('');
  const selectedAppId = useUIStore((state) => state.selectedAppId);
  const setSelectedAppId = useUIStore((state) => state.setSelectedAppId);
  const setMobilePanelOpen = useUIStore((state) => state.setMobilePanelOpen);

  const { data, isLoading, isError, error, refetch } = useQuery<AppSummary[], Error>({
    queryKey: ['apps'],
    queryFn: fetchApps,
    retry: 2,
    staleTime: 1000 * 60,
    gcTime: 1000 * 60 * 5
  });

  const filteredApps = useMemo(
    () => data?.filter((app) => app.name.toLowerCase().includes(query.toLowerCase())) ?? [],
    [data, query]
  );

  return (
    <div className="space-y-4">
      <div>
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">Apps</h2>
          <span className="text-xs text-slate-500">Select one to load graph</span>
        </div>
        <div className="mt-3 flex items-center gap-2 rounded-3xl border border-slate-800 bg-slate-950 px-3 py-2">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search apps"
            className="w-full bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-500"
            aria-label="Search apps"
          />
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((key) => (
            <div key={key} className="h-24 rounded-3xl bg-slate-900/80 animate-pulse" />
          ))}
        </div>
      ) : isError ? (
        <div className="rounded-3xl border border-rose-500/20 bg-rose-500/5 p-4 text-sm text-rose-200">
          <p>Unable to load apps.</p>
          <button
            type="button"
            onClick={() => refetch()}
            className="mt-3 inline-flex rounded-full bg-rose-500 px-3 py-2 text-sm font-semibold text-slate-950 transition hover:bg-rose-400"
          >
            Retry
          </button>
        </div>
      ) : !filteredApps?.length ? (
        <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-6 text-sm text-slate-400">
          No apps matched your query. Try a different search term.
        </div>
      ) : (
        <div className="grid gap-3">
          {filteredApps.map((app) => (
            <AppCard
              key={app.id}
              app={app}
              isActive={app.id === selectedAppId}
              onSelect={() => {
                setSelectedAppId(app.id);
                setMobilePanelOpen(false);
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
