import type { ReactNode } from 'react';
import type { ViewerSettings } from '../types';

interface Props {
  settings: ViewerSettings;
  onChange: (patch: Partial<ViewerSettings>) => void;
  onReset: () => void;
}

function ControlGroup({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="mb-5">
      <div className="text-xs text-gray-500 mb-2">{label}</div>
      {children}
    </div>
  );
}

function SliderRow({
  label,
  value,
  min,
  max,
  step,
  display,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  onChange: (v: number) => void;
}) {
  return (
    <div className="mb-3">
      <div className="flex justify-between text-xs text-gray-700 mb-1">
        <span>{label}</span>
        <span className="text-blue-600">{display}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full accent-blue-600"
      />
    </div>
  );
}

const COLOR_MODES: { id: ViewerSettings['colorMode']; label: string }[] = [
  // { id: 'elevation', label: 'Elevation' },
  { id: 'rgb', label: 'Scan RGB' },
  { id: 'solid', label: 'Solid' },
];

const PRESET_BACKGROUNDS = ['#0b0e14', '#000000', '#ffffff', '#1a2233'];

export default function Sidebar({ settings, onChange, onReset }: Props) {
  return (
    <aside className="w-64 shrink-0 border-r border-gray-200 bg-white overflow-y-auto px-5 py-6 text-sm">
      <ControlGroup label="Point Size">
        <SliderRow
          label="Size"
          value={settings.pointSize}
          min={0.002}
          max={0.15}
          step={0.001}
          display={settings.pointSize.toFixed(3)}
          onChange={(v) => onChange({ pointSize: v })}
        />
      </ControlGroup>

      <ControlGroup label="Opacity">
        <SliderRow
          label="Alpha"
          value={settings.opacity}
          min={0.05}
          max={1}
          step={0.01}
          display={`${Math.round(settings.opacity * 100)}%`}
          onChange={(v) => onChange({ opacity: v })}
        />
      </ControlGroup>

      <ControlGroup label="Color Mode">
        <div className="flex flex-col gap-1">
          {COLOR_MODES.map((mode) => (
            <button
              key={mode.id}
              onClick={() => onChange({ colorMode: mode.id })}
              className={`text-left text-xs px-2.5 py-1.5 rounded border ${
                settings.colorMode === mode.id
                  ? 'border-blue-500 text-blue-700 bg-blue-50'
                  : 'border-gray-200 text-gray-700'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>
        {settings.colorMode === 'solid' && (
          <div className="mt-2 flex items-center gap-2">
            <input
              type="color"
              value={settings.solidColor}
              onChange={(e) => onChange({ solidColor: e.target.value })}
              className="w-8 h-8 rounded border border-gray-200 bg-transparent cursor-pointer"
            />
            <span className="text-xs text-gray-500">{settings.solidColor}</span>
          </div>
        )}
      </ControlGroup>

      <ControlGroup label="Background">
        <div className="flex items-center gap-2">
          {PRESET_BACKGROUNDS.map((bg) => (
            <button
              key={bg}
              onClick={() => onChange({ backgroundColor: bg })}
              className={`w-6 h-6 rounded border-2 ${
                settings.backgroundColor === bg ? 'border-blue-500' : 'border-gray-200'
              }`}
              style={{ backgroundColor: bg }}
            />
          ))}
          <input
            type="color"
            value={settings.backgroundColor}
            onChange={(e) => onChange({ backgroundColor: e.target.value })}
            className="w-6 h-6 rounded border border-gray-200 bg-transparent cursor-pointer"
          />
        </div>
      </ControlGroup>

      <ControlGroup label="Navigation">
        <ul className="text-xs text-gray-500 space-y-1">
          <li><span className="text-gray-700">Drag</span> — rotate</li>
          <li><span className="text-gray-700">Scroll</span> — zoom</li>
          <li><span className="text-gray-700">Right-drag</span> — pan</li>
        </ul>
      </ControlGroup>

      <button
        onClick={onReset}
        className="w-full text-xs px-3 py-2 rounded border border-gray-200 text-gray-700 hover:bg-gray-50"
      >
        Reset View
      </button>
    </aside>
  );
}
