export enum ToolMode {
  SELECT = 'SELECT',
  WIRE = 'WIRE',
  PLACE = 'PLACE'
}

export enum ComponentType {
  RESISTOR = 'RESISTOR',
  CAPACITOR = 'CAPACITOR',
  INDUCTOR = 'INDUCTOR',
  VOLTAGE_SOURCE = 'VOLTAGE_SOURCE',
  GROUND = 'GROUND',
  LED = 'LED',
  TRANSISTOR_NPN = 'TRANSISTOR_NPN',
  OPAMP = 'OPAMP'
}

export interface Coordinates {
  x: number;
  y: number;
}

export interface CircuitComponent {
  id: string;
  type: ComponentType;
  x: number;
  y: number;
  rotation: number; // 0, 90, 180, 270
  value: string; // e.g., "10k", "5V", "10uF"
  label: string; // e.g., "R1", "V1"
}

export interface Wire {
  id: string;
  start: Coordinates;
  end: Coordinates;
}

export interface SimulationPoint {
  time: number;
  voltage: number;
  current: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}
