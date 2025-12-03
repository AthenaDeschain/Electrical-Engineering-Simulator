import React from 'react';
import { ComponentType, ToolMode } from '../types';
import { Zap, Activity, Battery, Triangle, ArrowDown, Cpu, Radio, AlignCenterHorizontal } from 'lucide-react';

interface ComponentLibraryProps {
  onSelectType: (type: ComponentType) => void;
  selectedType: ComponentType | null;
  setToolMode: (mode: ToolMode) => void;
}

const ComponentLibrary: React.FC<ComponentLibraryProps> = ({ onSelectType, selectedType, setToolMode }) => {
  
  const components = [
    { type: ComponentType.RESISTOR, label: 'Resistor', icon: <AlignCenterHorizontal className="w-6 h-6" /> },
    { type: ComponentType.CAPACITOR, label: 'Capacitor', icon: <Activity className="w-6 h-6" /> },
    { type: ComponentType.INDUCTOR, label: 'Inductor', icon: <Radio className="w-6 h-6" /> },
    { type: ComponentType.VOLTAGE_SOURCE, label: 'Voltage Src', icon: <Battery className="w-6 h-6" /> },
    { type: ComponentType.GROUND, label: 'Ground', icon: <ArrowDown className="w-6 h-6" /> },
    { type: ComponentType.LED, label: 'LED', icon: <Zap className="w-6 h-6" /> },
    { type: ComponentType.TRANSISTOR_NPN, label: 'NPN Transistor', icon: <Cpu className="w-6 h-6" /> },
    { type: ComponentType.OPAMP, label: 'Op-Amp', icon: <Triangle className="w-6 h-6" /> },
  ];

  const handleSelect = (type: ComponentType) => {
    onSelectType(type);
    setToolMode(ToolMode.PLACE);
  };

  return (
    <div className="w-64 bg-slate-900 border-r border-slate-700 flex flex-col">
      <div className="p-4 border-b border-slate-700">
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400">Library</h2>
      </div>
      <div className="flex-1 overflow-y-auto p-2 space-y-2">
        {components.map((comp) => (
          <button
            key={comp.type}
            onClick={() => handleSelect(comp.type)}
            className={`w-full flex items-center p-3 rounded-md transition-all ${
              selectedType === comp.type 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50' 
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
            }`}
          >
            <div className="mr-3 text-current opacity-80">{comp.icon}</div>
            <span className="font-medium text-sm">{comp.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ComponentLibrary;
