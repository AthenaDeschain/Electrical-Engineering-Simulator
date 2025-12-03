import React from 'react';
import { Play, Square, Share2, Trash2, MousePointer2, Cable } from 'lucide-react';
import { ToolMode } from '../types';

interface TopBarProps {
  onRunSimulation: () => void;
  onStopSimulation: () => void;
  isSimulating: boolean;
  onClear: () => void;
  toolMode: ToolMode;
  setToolMode: (mode: ToolMode) => void;
}

const TopBar: React.FC<TopBarProps> = ({ 
  onRunSimulation, 
  onStopSimulation, 
  isSimulating, 
  onClear,
  toolMode,
  setToolMode
}) => {
  return (
    <div className="h-14 bg-slate-900 border-b border-slate-700 flex items-center px-4 justify-between shrink-0 z-20">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
            <Cable className="text-white w-5 h-5" />
        </div>
        <h1 className="text-lg font-bold text-slate-100 tracking-tight">CircuitMind <span className="text-blue-500 font-light">Studio</span></h1>
      </div>

      <div className="flex items-center gap-1 bg-slate-800 p-1 rounded-lg border border-slate-700">
        <button
            onClick={() => setToolMode(ToolMode.SELECT)}
            className={`p-2 rounded flex items-center gap-2 text-sm font-medium transition-colors ${toolMode === ToolMode.SELECT ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400 hover:text-white hover:bg-slate-700/50'}`}
        >
            <MousePointer2 size={16} /> Select
        </button>
        <button
            onClick={() => setToolMode(ToolMode.WIRE)}
            className={`p-2 rounded flex items-center gap-2 text-sm font-medium transition-colors ${toolMode === ToolMode.WIRE ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400 hover:text-white hover:bg-slate-700/50'}`}
        >
            <Cable size={16} /> Wire
        </button>
      </div>

      <div className="flex items-center gap-3">
        {!isSimulating ? (
          <button 
            onClick={onRunSimulation}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded-md font-medium text-sm transition-all shadow-lg shadow-green-900/20 active:translate-y-0.5"
          >
            <Play size={16} fill="currentColor" /> Run Sim
          </button>
        ) : (
          <button 
            onClick={onStopSimulation}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded-md font-medium text-sm transition-all shadow-lg shadow-red-900/20 active:translate-y-0.5"
          >
            <Square size={16} fill="currentColor" /> Stop
          </button>
        )}
        
        <div className="w-px h-8 bg-slate-700 mx-1"></div>

        <button 
            onClick={onClear}
            className="p-2 text-slate-400 hover:text-red-400 hover:bg-slate-800 rounded-md transition-colors"
            title="Clear Circuit"
        >
            <Trash2 size={20} />
        </button>
        <button 
             className="p-2 text-slate-400 hover:text-blue-400 hover:bg-slate-800 rounded-md transition-colors"
             title="Export"
        >
            <Share2 size={20} />
        </button>
      </div>
    </div>
  );
};

export default TopBar;
