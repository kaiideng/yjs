import { YMap, YArray } from '../../types/index.js';
import { YLayer } from './YLayer.js';
import { YShape } from './YShape.js';
import { YPicture } from './YPicture.js';

export interface WhiteboardProps {
  width?: number;
  height?: number;
  background?: string;
  layers?: YLayer[];
}

export declare class YWhiteboard extends YMap {
  width: number;
  height: number;
  background: string;
  layers: YArray<YLayer>;
  constructor(width?: number, height?: number, background?: string);
  addLayer(layer: YLayer): void;
  removeLayer(layer: YLayer): void;
  getLayerByName(name: string): YLayer | undefined;
  createShape(type: string, x?: number, y?: number, width?: number, height?: number, strokeColor?: string, fillColor?: string): YShape;
  createPicture(src: string, x?: number, y?: number, width?: number, height?: number): YPicture;
  toJSON(): WhiteboardProps;
}
