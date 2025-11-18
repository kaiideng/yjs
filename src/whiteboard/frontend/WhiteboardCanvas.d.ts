import { YWhiteboard } from '../types/YWhiteboard.js';
import { YOperationTrace } from '../types/YOperationTrace.js';

export interface WhiteboardCanvasOptions {
  container: HTMLElement;
  whiteboard: YWhiteboard;
  onOperation?: (operation: any) => void;
}

export declare class WhiteboardCanvas {
  container: HTMLElement;
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  whiteboard: YWhiteboard;
  operationTrace: YOperationTrace | null;
  isDrawing: boolean;
  lastPoint: { x: number; y: number } | null;
  selectedElement: any | null;
  options: WhiteboardCanvasOptions;
  constructor(options: WhiteboardCanvasOptions);
  init(): void;
  render(): void;
  renderElement(element: any): void;
  renderLayer(layer: any): void;
  handleMouseDown(event: MouseEvent): void;
  handleMouseMove(event: MouseEvent): void;
  handleMouseUp(event: MouseEvent): void;
  handleMouseOut(event: MouseEvent): void;
  handleKeyDown(event: KeyboardEvent): void;
  handleResize(): void;
  addShape(type: string, x: number, y: number, width: number, height: number): void;
  addPicture(src: string, x: number, y: number, width: number, height: number): void;
  updateElement(elementId: string, props: any): void;
  removeElement(elementId: string): void;
  private getCanvasCoordinates(event: MouseEvent): { x: number; y: number };
  private getScaledCoordinates(x: number, y: number): { x: number; y: number };
}
