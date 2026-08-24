export type ElementCategory = 'structure' | 'living' | 'bedroom' | 'kitchen' | 'bathroom' | 'all';

export interface CatalogItem {
  type: string;
  name: string;
  category: string;
  defaultWidth: number;   // in pixels
  defaultHeight: number;  // in pixels
  minWidth?: number;      // min width in px (e.g. 40)
  minHeight?: number;     // min height in px (e.g. 40)
  maxWidth?: number;
  maxHeight?: number;
  color: string;
  borderColor: string;
  textColor?: string;
  iconName: string;
  label: string;
  description?: string;
}

export interface FloorPlanElement {
  id: string;
  type: string;
  name: string;
  label: string;
  width: number;          // in pixels
  height: number;         // in pixels
  originalWidth: number;  // original initial width in pixels (for change tracking)
  originalHeight: number; // original initial height in pixels (for change tracking)
  x: number;              // in pixels from top-left
  y: number;              // in pixels from top-left
  rotation: number;       // in degrees (0 - 360)
  zIndex: number;
  color?: string;
  borderColor?: string;
  textColor?: string;
  locked?: boolean;
}

export interface CanvasSettings {
  canvasWidth: number;    // default 1000px
  canvasHeight: number;   // default 650px
  gridSize: number;       // default 20px grid
  snapToGrid: boolean;
  snapStep: number;       // default 10px snap
  showGrid: boolean;
  showDimensions: boolean;
  showLabels: boolean;
}

export interface DragItemData {
  type: string;
  source: 'catalog' | 'canvas';
  id?: string;
  offsetX?: number;
  offsetY?: number;
}
