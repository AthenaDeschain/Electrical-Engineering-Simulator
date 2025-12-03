import React, { useState, useEffect, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import TopBar from './components/TopBar';
import ComponentLibrary from './components/ComponentLibrary';
import Canvas from './components/Canvas';
import AIAssistant from './components/AIAssistant';
import Oscilloscope from './components/Oscilloscope';
import { CircuitComponent, Wire, ToolMode, ComponentType, Coordinates, SimulationPoint } from './types';

const App: React.FC = () => {
  // State
  const [components, setComponents] = useState<CircuitComponent[]>([]);
  const [wires, setWires] = useState<Wire[]>([]);
  const [toolMode, setToolMode] = useState<ToolMode>(ToolMode.SELECT);
  const [selectedLibraryType, setSelectedLibraryType] = useState<ComponentType | null>(null);
  const [selectedComponentId, setSelectedComponentId] = useState<string | null>(null);
  const [isSimulating, setIsSimulating] = useState(false);
  const [simData, setSimData] = useState<SimulationPoint[]>([]);

  // Handlers
  const handlePlaceComponent = (x: number, y: number) => {
    if (!selectedLibraryType) return;

    const typeCounts = components.filter(c => c.type === selectedLibraryType).length;
    const prefix = selectedLibraryType === ComponentType.RESISTOR ? 'R' : 
                   selectedLibraryType === ComponentType.CAPACITOR ? 'C' :
                   selectedLibraryType === ComponentType.VOLTAGE_SOURCE ? 'V' : 
                   selectedLibraryType === ComponentType.LED ? 'D' : 'U';
    
    // Default values
    let value = "1k";
    if (selectedLibraryType === ComponentType.VOLTAGE_SOURCE) value = "5V";
    if (selectedLibraryType === ComponentType.CAPACITOR) value = "10uF";

    const newComponent: CircuitComponent = {
      id: uuidv4(),
      type: selectedLibraryType,
      x,
      y,
      rotation: 0,
      value,
      label: `${prefix}${typeCounts + 1}`
    };

    setComponents([...components, newComponent]);
    // Don't reset tool mode to allow rapid placement
  };

  const handleAddWire = (start: Coordinates, end: Coordinates) => {
    if (start.x === end.x && start.y === end.y) return; // Prevent 0 length wires
    
    const newWire: Wire = {
      id: uuidv4(),
      start,
      end
    };
    setWires([...wires, newWire]);
  };

  const handleDeleteComponent = (id: string) => {
    setComponents(components.filter(c => c.id !== id));
    setSelectedComponentId(null);
  };

  const handleClear = () => {
    if (window.confirm("Are you sure you want to clear the entire circuit?")) {
      setComponents([]);
      setWires([]);
      setIsSimulating(false);
      setSimData([]);
    }
  };

  // Simulation Logic (Mock)
  useEffect(() => {
    let interval: number;
    if (isSimulating) {
        let time = 0;
        interval = window.setInterval(() => {
            time += 0.1;
            // Generate some plausible looking waves based on circuit complexity
            // More components = more complex wave interference
            const complexity = components.length > 0 ? components.length : 1;
            
            const voltage = Math.sin(time) * 5 + (Math.sin(time * complexity) * 2);
            const current = Math.cos(time) * 2 + (Math.random() * 0.2);
            
            setSimData(prev => {
                const newData = [...prev, { time: parseFloat(time.toFixed(1)), voltage, current }];
                if (newData.length > 50) newData.shift(); // Keep window small
                return newData;
            });
        }, 100);
    } else {
        setSimData([]);
    }

    return () => clearInterval(interval);
  }, [isSimulating, components.length]);


  return (
    <div className="flex flex-col h-screen w-screen bg-slate-950 text-slate-200">
      <TopBar 
        onRunSimulation={() => setIsSimulating(true)}
        onStopSimulation={() => setIsSimulating(false)}
        isSimulating={isSimulating}
        onClear={handleClear}
        toolMode={toolMode}
        setToolMode={setToolMode}
      />

      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar */}
        <ComponentLibrary 
            onSelectType={setSelectedLibraryType} 
            selectedType={selectedLibraryType}
            setToolMode={setToolMode}
        />

        {/* Main Workspace */}
        <div className="flex-1 flex flex-col relative">
            <Canvas 
                components={components}
                wires={wires}
                toolMode={toolMode}
                selectedComponentType={selectedLibraryType}
                onPlaceComponent={handlePlaceComponent}
                onAddWire={handleAddWire}
                onSelectComponent={setSelectedComponentId}
                selectedComponentId={selectedComponentId}
                onDeleteComponent={handleDeleteComponent}
            />
            
            {/* Simulation View (Bottom Panel) */}
            <Oscilloscope simulationData={simData} isActive={isSimulating} />
        </div>

        {/* Right Sidebar (AI) */}
        <AIAssistant components={components} wires={wires} />
      </div>
    </div>
  );
};

export default App;
