import React, { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Activity } from 'lucide-react';
import { SimulationPoint } from '../types';

interface OscilloscopeProps {
  simulationData: SimulationPoint[];
  isActive: boolean;
}

const Oscilloscope: React.FC<OscilloscopeProps> = ({ simulationData, isActive }) => {
  // If no data, show a flat line
  const [data, setData] = useState<SimulationPoint[]>([]);

  useEffect(() => {
    if (simulationData.length > 0) {
      setData(simulationData);
    } else {
        // Dummy flatline
        setData(Array.from({ length: 20 }, (_, i) => ({ time: i, voltage: 0, current: 0 })));
    }
  }, [simulationData]);

  return (
    <div className="h-64 bg-slate-900 border-t border-slate-700 flex flex-col">
      <div className="p-2 border-b border-slate-700 flex justify-between items-center bg-slate-800/50">
        <div className="flex items-center gap-2 text-slate-300">
            <Activity className="w-4 h-4 text-green-400" />
            <span className="text-xs font-bold uppercase tracking-wider">Oscilloscope View</span>
        </div>
        <div className="flex gap-4 text-xs">
            <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-cyan-400"></div>
                <span className="text-slate-400">Voltage (V)</span>
            </div>
            <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-pink-400"></div>
                <span className="text-slate-400">Current (mA)</span>
            </div>
        </div>
      </div>
      
      <div className="flex-1 w-full p-2 relative">
         {!isActive && (
             <div className="absolute inset-0 flex items-center justify-center z-10 bg-slate-900/50 backdrop-blur-sm">
                 <span className="text-slate-500 text-sm font-mono">SIMULATION STOPPED</span>
             </div>
         )}
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis 
                dataKey="time" 
                tick={{ fill: '#64748b', fontSize: 10 }} 
                axisLine={{ stroke: '#334155' }}
            />
            <YAxis 
                yAxisId="left" 
                tick={{ fill: '#64748b', fontSize: 10 }} 
                axisLine={{ stroke: '#334155' }}
                domain={['auto', 'auto']}
            />
            <YAxis 
                yAxisId="right" 
                orientation="right" 
                tick={{ fill: '#64748b', fontSize: 10 }} 
                axisLine={{ stroke: '#334155' }}
            />
            <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f8fafc' }}
                itemStyle={{ fontSize: '12px' }}
            />
            <Line 
                yAxisId="left"
                type="monotone" 
                dataKey="voltage" 
                stroke="#22d3ee" 
                strokeWidth={2} 
                dot={false}
                isAnimationActive={false}
            />
            <Line 
                yAxisId="right"
                type="monotone" 
                dataKey="current" 
                stroke="#f472b6" 
                strokeWidth={2} 
                dot={false}
                isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Oscilloscope;
