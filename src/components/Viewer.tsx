import { Grid, OrbitControls } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import { Suspense, useState } from 'react';
import * as THREE from 'three';
import type { CameraReadout, CloudStats, LoadStatus, ViewerSettings } from '../types';
import CameraTracker from './CameraTracker';
import PointCloudMesh from './PointCloudMesh';

interface Props {
  geometry: THREE.BufferGeometry | null;
  status: LoadStatus;
  progress: number;
  stats: CloudStats | null;
  settings: ViewerSettings;
  onCameraUpdate: (readout: CameraReadout) => void;
  cameraReadout: CameraReadout;
}

export default function Viewer({
  geometry,
  status,
  progress,
  stats,
  settings,
  onCameraUpdate,
  cameraReadout,
}: Props) {
  const [showGrid, setShowGrid] = useState(true);

  const initialCameraDistance = stats
    ? Math.max(
        stats.boundsMax[0] - stats.boundsMin[0],
        stats.boundsMax[2] - stats.boundsMin[2],
        10
      ) * 1.3
    : 20;

  // Stats hold the ORIGINAL (pre-recenter) coordinates, but the rendered
  // geometry has been shifted so its bounding-box center sits at the
  // origin. Ground the reference grid at the recentered floor level:
  // (original min Y) - (original center Y).
  const centeredFloorY = stats ? stats.boundsMin[1] - stats.center[1] : 0;

  return (
    <div className="relative flex-1 h-full overflow-hidden" style={{ backgroundColor: settings.backgroundColor }}>
      <Canvas
        camera={{ position: [initialCameraDistance * 0.6, initialCameraDistance * 0.5, initialCameraDistance * 0.6], fov: 50, near: 0.01, far: 5000 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        dpr={[1, 1.75]}
      >
        <color attach="background" args={[settings.backgroundColor]} />
        <ambientLight intensity={0.6} />
        <CameraTracker onUpdate={onCameraUpdate} />
        <Suspense fallback={null}>
          {geometry && <PointCloudMesh geometry={geometry} settings={settings} />}
        </Suspense>
        {showGrid && (
          <Grid
            args={[100, 100]}
            cellColor="#e5e7eb"
            sectionColor="#cbd5e1"
            fadeDistance={60}
            fadeStrength={1.5}
            infiniteGrid
            position={[0, centeredFloorY, 0]}
          />
        )}
        <OrbitControls
          makeDefault
          enableDamping
          dampingFactor={0.08}
          rotateSpeed={0.6}
          zoomSpeed={0.9}
          panSpeed={0.7}
          minDistance={0.05}
          maxDistance={500}
        />
      </Canvas>

      <div className="absolute bottom-3 left-4 text-xs text-gray-700 bg-white/80 px-2 py-1 rounded pointer-events-none">
        <div>
          X {cameraReadout.x.toFixed(2)} Y {cameraReadout.y.toFixed(2)} Z {cameraReadout.z.toFixed(2)}
        </div>
        <div className="text-gray-500">Range {cameraReadout.distance.toFixed(2)} m</div>
      </div>

      <button
        onClick={() => setShowGrid((v) => !v)}
        className="absolute top-3 right-4 text-xs px-2 py-1 rounded border border-gray-200 text-gray-700 bg-white/90 hover:bg-gray-50 pointer-events-auto"
      >
        Grid {showGrid ? 'On' : 'Off'}
      </button>

      {status === 'loading' && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-white/90">
          <div className="text-gray-900 text-sm font-medium">Scanning dataset</div>
          <div className="w-64 h-1 bg-gray-200 rounded overflow-hidden">
            <div
              className="h-full bg-blue-600 transition-all duration-200"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="text-gray-500 text-xs">{progress}%</div>
        </div>
      )}
    </div>
  );
}
