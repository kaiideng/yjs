import { AbstractType } from '../../internals.js';

export interface ShapeProps {
  type: string;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  strokeColor?: string;
  fillColor?: string;
  strokeWidth?: number;
  strokeStyle?: string;
  rotation?: number;
  opacity?: number;
  zIndex?: number;
  [key: string]: any; // Allow additional properties for subclasses like YPicture
}

export declare class YShape extends AbstractType {
  type: string;
  x: number;
  y: number;
  width: number;
  height: number;
  strokeColor: string;
  fillColor: string;
  strokeWidth: number;
  strokeStyle: string;
  rotation: number;
  opacity: number;
  zIndex: number;
  constructor(type: string, x?: number, y?: number, width?: number, height?: number, strokeColor?: string, fillColor?: string);
  update(props: Partial<ShapeProps>): void;
  toJSON(): ShapeProps;
}
