import React, { useState, useMemo } from 'react';
import { WorldMap } from './components/WorldMap';
import { EntityDetailPanel } from './components/ui/EntityDetailPanel';
import { INITIAL_WORLD_DATA } from './game/world-generator';

export default function App() {
  const [selectedEntityId, setSelectedEntityId] = useState<string | null>(null);

  const selectedEntity = useMemo(() =>
    INITIAL_WORLD_DATA.find(e => e.id === selectedEntityId),
  [selectedEntityId]);

  return (
    <div className="relative w-full h-screen bg-slate-900 overflow-hidden font-sans">
      <div className="absolute inset-0 z-0">
        <WorldMap
          entities={INITIAL_WORLD_DATA}
          onSelectEntity={(e) => setSelectedEntityId(e?.id || null)}
          selectedEntityId={selectedEntityId}
        />
      </div>

      <div className="absolute top-0 left-0 right-0 p-4 z-10 pointer-events-none flex justify-end items-start">
        <div className="bg-black/80 backdrop-blur border border-white/10 px-4 py-2 rounded-full pointer-events-auto flex items-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-xs font-mono text-green-400">Simulation Running</span>
        </div>
      </div>

      {selectedEntity && <EntityDetailPanel entity={selectedEntity} />}

      {!selectedEntity && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 pointer-events-none text-center">
          <div className="bg-black/50 backdrop-blur px-6 py-3 rounded-full border border-white/10 text-sm text-gray-300 animate-bounce">
            Click a settlement to inspect details
          </div>
        </div>
      )}
    </div>
  );
}
