import { YShape } from './YShape.js';

export interface PictureProps extends ShapeProps {
  type: 'picture';
  src: string;
  alt?: string;
  scaleX: number;
  scaleY: number;
}

export declare class YPicture extends YShape {
  src: string;
  alt?: string;
  scaleX: number;
  scaleY: number;
  constructor(src: string, x?: number, y?: number, width?: number, height?: number, alt?: string);
  update(props: Partial<PictureProps>): void;
  toJSON(): PictureProps;
}
