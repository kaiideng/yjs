import { AbstractType } from '../../internals.js';

export interface OperationTraceProps {
  userId: string;
  type: string;
  targetId: string;
  timestamp: number;
  data: any;
  deviceType: string;
  sessionId?: string;
}

export declare class YOperationTrace extends AbstractType {
  userId: string;
  type: string;
  targetId: string;
  timestamp: number;
  data: any;
  deviceType: string;
  sessionId?: string;
  constructor(userId: string, type: string, targetId: string, timestamp: number, data: any, deviceType?: string);
  updateData(data: any): void;
  toJSON(): OperationTraceProps;
}
