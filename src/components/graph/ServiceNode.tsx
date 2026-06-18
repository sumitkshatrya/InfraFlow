import { motion } from 'framer-motion';
import { Circle, Cpu, Database, Globe, Server, Shield } from 'lucide-react';
import { Handle, Position } from 'reactflow';
import type { NodeProps } from 'reactflow';
import type { AppNodeData } from '../../types';

const STATUS_STYLES: Record<AppNodeData['status'], string> = {
  Healthy: 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/20',
  Degraded: 'bg-amber-500/15 text-amber-300 border border-amber-500/20',
  Down: 'bg-rose-500/15 text-rose-300 border border-rose-500/20'
};

export function ServiceNode({ data, selected }: NodeProps<AppNodeData>) {
  const lowerName = data.name.toLowerCase();
  const Icon = lowerName.includes('database') || lowerName.includes('postgres') || lowerName.includes('mongo')
    ? Database
    : lowerName.includes('gateway') || lowerName.includes('proxy')
    ? Shield
    : lowerName.includes('frontend') || lowerName.includes('portal')
    ? Globe
    : Server;

  return (
    <>
      <Handle type="target" position={Position.Left} className="!h-2.5 !w-2.5 !border-2 !border-slate-950 !bg-sky-400" />
      <motion.div
        initial={false}
        animate={{ scale: selected ? 1.02 : 1 }}
        className={`w-[292px] rounded-[22px] border bg-[#05070d]/95 p-4 shadow-[0_18px_48px_rgba(0,0,0,0.45)] transition-all ${
          selected ? 'border-sky-400/60 ring-2 ring-sky-500/20' : 'border-slate-800/90'
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-slate-100">
            <span className="grid h-8 w-8 place-items-center rounded-xl border border-slate-800 bg-slate-900 text-sky-300">
              <Icon className="h-4.5 w-4.5" />
            </span>
            <div className="min-w-0">
              <h3 className="truncate text-sm font-semibold text-white">{data.name}</h3>
              <p className="mt-0.5 text-[11px] text-slate-500">Infra node</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-1 text-[10px] font-medium text-emerald-300">
              ${`${(data.value / 1000).toFixed(2)}`}/hr
            </span>
            <button
              type="button"
              className="grid h-7 w-7 place-items-center rounded-lg border border-slate-800 bg-slate-900 text-slate-400"
            >
              <Cpu className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-4 gap-2 text-center text-[10px] text-slate-400">
          <div>
            <p className="text-slate-500">CPU</p>
            <p className="mt-1 text-slate-200">{(data.value / 10).toFixed(2)}</p>
          </div>
          <div>
            <p className="text-slate-500">Memory</p>
            <p className="mt-1 text-slate-200">{(data.value / 6).toFixed(2)} GB</p>
          </div>
          <div>
            <p className="text-slate-500">Disk</p>
            <p className="mt-1 text-slate-200">10.00 GB</p>
          </div>
          <div>
            <p className="text-slate-500">Region</p>
            <p className="mt-1 text-slate-200">1</p>
          </div>
        </div>

        <div className="mt-4 rounded-full bg-slate-900/90 p-1">
          <div className="h-1.5 overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-[linear-gradient(90deg,#2563eb_0%,#22c55e_55%,#f59e0b_78%,#ef4444_100%)]"
              style={{ width: `${Math.max(data.value, 12)}%` }}
            />
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <div className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-medium ${STATUS_STYLES[data.status]}`}>
            <Circle className="h-2.5 w-2.5 fill-current stroke-current" />
            <span>{data.status}</span>
          </div>
          <p className="max-w-[150px] truncate text-[10px] text-slate-500">{data.description}</p>
        </div>
      </motion.div>
      <Handle type="source" position={Position.Right} className="!h-2.5 !w-2.5 !border-2 !border-slate-950 !bg-sky-400" />
    </>
  );
}
