import { Doc } from '../../types/index.js';
import { YWhiteboard } from '../types/YWhiteboard.js';

export interface VersionBranch {
  id: string;
  name: string;
  parentId: string | null;
  createdBy: string;
  createdAt: number;
  updatedAt: number;
  whiteboard: YWhiteboard;
}

export interface OfflineOperation {
  id: string;
  userId: string;
  operation: any;
  timestamp: number;
  branchId: string;
}

export interface CollaborationHeatmapPoint {
  userId: string;
  x: number;
  y: number;
  timestamp: number;
  type: string;
}

export declare class WhiteboardManager {
  doc: Doc;
  whiteboard: YWhiteboard;
  branches: Map<string, VersionBranch>;
  currentBranch: string;
  offlineOperations: Map<string, OfflineOperation[]>;
  constructor(doc: Doc, whiteboardId: string);
  createVersionBranch(name: string, userId: string): string;
  switchVersionBranch(branchId: string): void;
  mergeVersionBranch(sourceBranchId: string, targetBranchId: string): void;
  getVersionBranches(): VersionBranch[];
  cacheOfflineOperation(userId: string, operation: any): void;
  applyOfflineOperations(): void;
  clearOfflineOperations(): void;
  updateCollaborationHeatmap(userId: string, x: number, y: number, type: string): void;
}
