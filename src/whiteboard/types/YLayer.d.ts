import { YMap, YArray } from '../../types/index.js';
import { YShape } from './YShape.js';
import { YPicture } from './YPicture.js';

export type LayerElement = YShape | YPicture;

export interface LayerProps {
  name?: string;
  visible?: boolean;
  locked?: boolean;
  elements?: LayerElement[];
}

export declare class YLayer extends YMap {
  name: string;
  visible: boolean;
  locked: boolean;
  elements: YArray<LayerElement>;
  constructor(name?: string, visible?: boolean, locked?: boolean);
  addElement(element: LayerElement): void;
  removeElement(element: LayerElement): void;
  toJSON(): LayerProps;
}
