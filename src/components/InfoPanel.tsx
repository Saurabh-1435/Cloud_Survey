import type { CloudStats, LoadStatus } from '../types';

interface Props {
  status: LoadStatus;
  stats: CloudStats | null;
  error: string | null;
}

function fmt(n: number) {
  return n.toFixed(2);
}

export default function InfoPanel({ status, stats, error }: Props) {
  return (
    <footer className="h-9 shrink-0 border-t border-gray-200 bg-white flex items-center justify-between px-5 text-xs text-gray-500">
      <div className="flex items-center gap-4">
        <span>
          X [{stats ? `${fmt(stats.boundsMin[0])}, ${fmt(stats.boundsMax[0])}` : '—'}]
          {' '}Y [{stats ? `${fmt(stats.boundsMin[1])}, ${fmt(stats.boundsMax[1])}` : '—'}]
          {' '}Z [{stats ? `${fmt(stats.boundsMin[2])}, ${fmt(stats.boundsMax[2])}` : '—'}]
        </span>
        <span>Color {stats ? (stats.hasColor ? 'Yes' : 'No') : '—'}</span>
      </div>

      {error && status === 'ready' && (
        <span className="text-amber-600 truncate max-w-[50%]" title={error}>
          ⚠ {error}
        </span>
      )}
    </footer>
  );
}
