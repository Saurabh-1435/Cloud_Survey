import type { CloudStats, LoadStatus } from '../types';

interface Props {
  status: LoadStatus;
  stats: CloudStats | null;
  fileName: string;
}

const STATUS_LABEL: Record<LoadStatus, string> = {
  idle: 'Idle',
  loading: 'Scanning',
  ready: 'Ready',
  error: 'Error',
};

const STATUS_COLOR: Record<LoadStatus, string> = {
  idle: 'text-gray-400',
  loading: 'text-amber-600',
  ready: 'text-blue-600',
  error: 'text-red-600',
};

export default function Header({ status, stats, fileName }: Props) {
  return (
    <header className="flex items-center justify-between px-4 py-3 border-b border-gray-200 bg-white text-sm">
      <div>
        <h1 className="text-gray-900 font-semibold">Point Cloud Survey</h1>
        <p className="text-gray-500 text-xs">{fileName}</p>
      </div>

      <div className="flex items-center gap-6 text-xs">
        <div>
          <span className="text-gray-500">Points: </span>
          <span className="text-gray-900 font-medium">
            {stats ? stats.totalPoints.toLocaleString() : '—'}
          </span>
        </div>

        <span className={`font-medium ${STATUS_COLOR[status]}`}>
          {STATUS_LABEL[status]}
        </span>
      </div>
    </header>
  );
}
