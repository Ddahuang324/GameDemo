import React, { useMemo } from 'react';
import { EntityData, EntityType } from '../../types';
import { KINGDOMS } from '../../config/kingdoms';
import { Activity, Users, Castle, Home } from 'lucide-react';

interface EntityDetailPanelProps {
  entity: EntityData;
}

export const EntityDetailPanel: React.FC<EntityDetailPanelProps> = ({ entity }) => {
  const kingdom = KINGDOMS[entity.kingdomId];

  const icon = useMemo(() => {
    switch(entity.type) {
      case EntityType.TOWN: return <Castle className="w-6 h-6 text-yellow-400" />;
      case EntityType.CASTLE: return <Activity className="w-6 h-6 text-red-400" />;
      case EntityType.VILLAGE: return <Home className="w-6 h-6 text-green-400" />;
    }
  }, [entity.type]);

  return (
    <div className="bg-gray-900/90 backdrop-blur-md border-l border-white/10 w-80 h-full p-6 flex flex-col transition-all duration-300 absolute right-0 top-0 bottom-0 z-10 shadow-2xl">
      <div className="flex items-center gap-3 mb-6 pb-6 border-b border-white/10">
        <div className="p-3 bg-white/5 rounded-lg border border-white/10">
          {icon}
        </div>
        <div>
          <h2 className="text-xl font-bold font-display">{entity.name}</h2>
          <div className="text-xs text-gray-400 flex items-center gap-1">
            <div className="w-2 h-2 rounded-full" style={{ background: kingdom.color }}></div>
            {kingdom.name}
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <h3 className="text-xs uppercase text-gray-500 font-semibold mb-3 tracking-wider">Demographics</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/5 p-3 rounded border border-white/10">
              <div className="text-gray-400 text-xs mb-1 flex items-center gap-1"><Users size={12}/> Population</div>
              <div className="text-lg font-mono text-white">{entity.population.toLocaleString()}</div>
            </div>
            <div className="bg-white/5 p-3 rounded border border-white/10">
              <div className="text-gray-400 text-xs mb-1">Prosperity</div>
              <div className="text-lg font-mono text-green-400">{entity.prosperity}</div>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-xs uppercase text-gray-500 font-semibold mb-3 tracking-wider">AI Agent State</h3>
          <div className="space-y-2">
            <div className="text-xs font-mono bg-black/40 p-2 rounded text-green-500 border border-green-900/30">
              &gt; Status: Idle<br/>
              &gt; Behavior: Patrol<br/>
              &gt; Last Update: 12ms ago
            </div>
          </div>
        </div>

        {entity.parentId && (
          <div className="bg-blue-900/20 border border-blue-500/20 p-3 rounded text-sm text-blue-200">
            Bound to settlement: <span className="font-bold">{entity.parentId}</span>
          </div>
        )}
      </div>

      <div className="mt-auto">
        <button className="w-full py-3 bg-white/10 hover:bg-white/20 transition-colors rounded border border-white/10 text-sm font-semibold uppercase tracking-wider">
          Inspect Agent
        </button>
      </div>
    </div>
  );
};
