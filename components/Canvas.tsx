import React, { useRef, useState, useEffect } from 'react';
import { CircuitComponent, Wire, ToolMode, ComponentType, Coordinates } from '../types';
import { X } from 'lucide-react';

interface CanvasProps {
  components: CircuitComponent[];
  wires: Wire[];
  toolMode: ToolMode;
  selectedComponentType: ComponentType | null;
  onPlaceComponent: (x: number, y: number) => void;
  onAddWire: (start: Coordinates, end: Coordinates) => void;
  onSelectComponent: (id: string | null) => void;
  onDeleteComponent: (id: string) => void;
  selectedComponentId: string | null;
}

const GRID_SIZE = 20;

const Canvas: React.FC<CanvasProps> = ({
  components,
  wires,
  toolMode,
  onPlaceComponent,
  onAddWire,
  onSelectComponent,
  onDeleteComponent,
  selectedComponentId
}) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [wireStart, setWireStart] = useState<Coordinates | null>(null);
  const [mousePos, setMousePos] = useState<Coordinates>({ x: 0, y: 0 });

  // Snap to grid helper
  const snapToGrid = (val: number) => Math.round(val / GRID_SIZE) * GRID_SIZE;

  const getSvgCoordinates = (e: React.MouseEvent) => {
    if (!svgRef.current) return { x: 0, y: 0 };
    const rect = svgRef.current.getBoundingClientRect();
    return {
      x: snapToGrid(e.clientX - rect.left),
      y: snapToGrid(e.clientY - rect.top)
    };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    setMousePos(getSvgCoordinates(e));
  };

  const handleClick = (e: React.MouseEvent) => {
    const coords = getSvgCoordinates(e);

    if (toolMode === ToolMode.PLACE) {
      onPlaceComponent(coords.x, coords.y);
    } else if (toolMode === ToolMode.WIRE) {
      if (!wireStart) {
        setWireStart(coords);
      } else {
        onAddWire(wireStart, coords);
        setWireStart(null);
      }
    } else if (toolMode === ToolMode.SELECT) {
      // Deselect if clicking empty space
      if (e.target === svgRef.current) {
        onSelectComponent(null);
      }
    }
  };

  // Render Different Component Types SVG
  const renderComponentShape = (type: ComponentType) => {
    const strokeClass = "stroke-current text-slate-200";
    switch (type) {
      case ComponentType.RESISTOR:
        return <path d="M0,0 L10,0 L15,-5 L25,5 L35,-5 L45,5 L50,0 L60,0" fill="none" className={strokeClass} strokeWidth="2" />;
      case ComponentType.CAPACITOR:
        return (
          <g className={strokeClass} strokeWidth="2">
            <line x1="0" y1="0" x2="25" y2="0" />
            <line x1="25" y1="-10" x2="25" y2="10" />
            <line x1="35" y1="-10" x2="35" y2="10" />
            <line x1="35" y1="0" x2="60" y2="0" />
          </g>
        );
      case ComponentType.INDUCTOR:
        return <path d="M0,0 L10,0 Q15,-10 20,0 Q25,-10 30,0 Q35,-10 40,0 Q45,-10 50,0 L60,0" fill="none" className={strokeClass} strokeWidth="2" />;
      case ComponentType.VOLTAGE_SOURCE:
        return (
           <g className={strokeClass} strokeWidth="2">
             <line x1="0" y1="0" x2="20" y2="0" />
             <circle cx="30" cy="0" r="10" fill="none" />
             <path d="M30,-6 L30,-2 M28,-4 L32,-4" /> {/* Plus sign */}
             <path d="M28,4 L32,4" /> {/* Minus sign */}
             <line x1="40" y1="0" x2="60" y2="0" />
           </g>
        );
      case ComponentType.GROUND:
        return (
          <g className={strokeClass} strokeWidth="2">
            <line x1="30" y1="-20" x2="30" y2="0" />
            <line x1="15" y1="0" x2="45" y2="0" />
            <line x1="20" y1="5" x2="40" y2="5" />
            <line x1="25" y1="10" x2="35" y2="10" />
          </g>
        );
        case ComponentType.LED:
            return (
                <g className={strokeClass} strokeWidth="2">
                    <line x1="0" y1="0" x2="20" y2="0" />
                    <line x1="40" y1="0" x2="60" y2="0" />
                    <path d="M20,-10 L20,10 L40,0 Z" fill="none" />
                    <line x1="40" y1="-10" x2="40" y2="10" />
                    <path d="M35,-12 L42,-19 M40,-8 L47,-15" strokeWidth="1.5" /> {/* Arrows */}
                </g>
            );
      default:
        return <rect x="0" y="-10" width="60" height="20" fill="none" stroke="currentColor" strokeWidth="2" />;
    }
  };

  return (
    <div className="relative flex-1 bg-slate-950 overflow-hidden cursor-crosshair h-full">
      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
            backgroundImage: `radial-gradient(#475569 1px, transparent 1px)`,
            backgroundSize: `${GRID_SIZE}px ${GRID_SIZE}px`
        }}
      />
      
      <svg
        ref={svgRef}
        className="w-full h-full"
        onMouseMove={handleMouseMove}
        onClick={handleClick}
      >
        <defs>
            <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="#64748b" />
            </marker>
        </defs>

        {/* Render Wires */}
        {wires.map((wire) => (
          <line
            key={wire.id}
            x1={wire.start.x}
            y1={wire.start.y}
            x2={wire.end.x}
            y2={wire.end.y}
            stroke="#94a3b8"
            strokeWidth="2"
            strokeLinecap="round"
          />
        ))}

        {/* Temporary Wire Being Drawn */}
        {toolMode === ToolMode.WIRE && wireStart && (
          <line
            x1={wireStart.x}
            y1={wireStart.y}
            x2={mousePos.x}
            y2={mousePos.y}
            stroke="#3b82f6"
            strokeWidth="2"
            strokeDasharray="5,5"
          />
        )}

        {/* Render Components */}
        {components.map((comp) => (
          <g
            key={comp.id}
            transform={`translate(${comp.x},${comp.y}) rotate(${comp.rotation})`}
            onClick={(e) => {
              e.stopPropagation();
              onSelectComponent(comp.id);
            }}
            className={`cursor-pointer transition-colors duration-200 ${selectedComponentId === comp.id ? 'text-blue-400' : 'text-slate-300 hover:text-white'}`}
          >
            {/* Selection Highlight */}
            {selectedComponentId === comp.id && (
                <rect x="-10" y="-20" width="80" height="40" fill="none" stroke="#3b82f6" strokeWidth="1" strokeDasharray="4,2" rx="4" />
            )}
            
            {/* Hit box for easier clicking */}
            <rect x="-5" y="-15" width="70" height="30" fill="transparent" />
            
            {/* Graphic */}
            {renderComponentShape(comp.type)}
            
            {/* Labels - Counter rotate text so it's always upright-ish */}
            <text 
                x="30" 
                y="-15" 
                textAnchor="middle" 
                fill="currentColor" 
                className="text-[10px] font-mono pointer-events-none select-none"
                transform={`rotate(${-comp.rotation}, 30, -15)`}
            >
                {comp.label}
            </text>
            <text 
                x="30" 
                y="20" 
                textAnchor="middle" 
                fill="#64748b" 
                className="text-[10px] font-mono pointer-events-none select-none"
                transform={`rotate(${-comp.rotation}, 30, 20)`}
            >
                {comp.value}
            </text>
            
            {/* Delete button if selected */}
            {selectedComponentId === comp.id && (
                 <foreignObject x="60" y="-30" width="20" height="20">
                    <button 
                        onClick={(e) => {
                            e.stopPropagation();
                            onDeleteComponent(comp.id);
                        }}
                        className="bg-red-500/80 hover:bg-red-500 text-white rounded-full p-0.5 flex items-center justify-center transition-colors"
                    >
                        <X size={12} />
                    </button>
                 </foreignObject>
            )}
          </g>
        ))}

        {/* Ghost Component for Placement */}
        {toolMode === ToolMode.PLACE && (
             <g
             transform={`translate(${mousePos.x},${mousePos.y})`}
             className="opacity-50 text-blue-300 pointer-events-none"
           >
              {/* @ts-ignore */}
             {renderComponentShape(selectedComponentType || ComponentType.RESISTOR)}
           </g>
        )}
      </svg>
      
      {/* Legend / Overlay Info */}
      <div className="absolute bottom-4 left-4 bg-slate-900/80 backdrop-blur border border-slate-700 p-2 rounded text-xs text-slate-400 pointer-events-none">
        <div>X: {mousePos.x}, Y: {mousePos.y}</div>
        <div>Mode: {toolMode}</div>
      </div>
    </div>
  );
};

export default Canvas;
