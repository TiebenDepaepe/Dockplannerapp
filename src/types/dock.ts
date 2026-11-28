// Dock type definitions

export interface BoatData {
  id: string;
  dockId: string;
  name: string;
  length: number;
  width: number;
  position: number;
  number: number;
  // Mooring state
  mooringType?: 'main' | 'finger';
  fingerDockIndex?: number;
  mooringSide?: 'left' | 'right';
  // Fixed location on yard docks (e.g. Zomerberging); undefined = not placed yet
  slotNumber?: number;
}

export interface PointAndAngle {
  x: number;
  y: number;
  angle: number; // in radians, direction the dock is facing
}

export interface DockDimensions {
  waterHeight: number;
  dockStartX: number;
  dockStartY: number;
  dockScale: number;
  dockThickness: number;
}

export type DockType = 'straight-with-curve' | 'straight' | 'segmented' | 'yard';

// A fixed, numbered boat location in a storage yard
export interface YardSlot {
  number: number;
  edge: 'top' | 'bottom' | 'left';
  // Centre of the place, in yard meters
  centerX: number;
  centerY: number;
  width: number; // across the place (max boat width)
  depth: number; // into the yard (max boat length)
  // Canvas rotation of the place. Its local +Y axis points into the yard, so
  // the places are angled and the boats nose towards the centre.
  bayRotation: number;
}

export interface YardLayout {
  width: number; // meters, horizontal extent of the paved area
  height: number; // meters, vertical extent of the paved area
  slots: YardSlot[];
  grassStrips: { x: number; y: number; width: number; height: number }[];
}

export interface DockConfig {
  id: string;
  name: string;
  type: DockType;
  totalLength: number;
  width: number; // meters
  defaultOrientation?: 'standard' | 'flipped'; // Orientation of boats relative to dock
  // Number the boats from the far end: boat 1 is the one at the highest position
  reverseNumbering?: boolean;
  // For curved docks
  straightSectionLength?: number;
  curveSectionLength?: number;
  curveAngleDegrees?: number;
  // For segmented docks
  segments?: {
    length: number;
    angle: number; // degrees
  }[];
  // For finger docks (future feature)
  fingerDocks?: {
    position: number; // Distance along main dock
    side: 'left' | 'right';
    length: number;
    width: number;
    leftLabel?: string;
    rightLabel?: string;
    leftSpace?: number;
    rightSpace?: number;
    hideLeftMooringZone?: boolean;
    hideRightMooringZone?: boolean;
  }[];
  // For yard docks (fixed numbered locations)
  yard?: YardLayout;
  showIntervalLabels?: boolean;
  restrictedZones?: {
    start: number;
    length: number;
    type: string;
  }[];
  // Parts of the dock for passing visitors. Boats may moor there, but the part
  // of a boat that lies inside one is drawn grey.
  visitorSections?: VisitorSection[];
}

export interface VisitorSection {
  start: number; // meters along the dock
  length: number; // meters
  label: string;
}

export interface DockGeometry {
  config: DockConfig;
  getPointAtDistance: (distance: number, startX: number, startY: number, scale: number) => PointAndAngle;
  calculateHorizontalExtent: (scale: number) => number;
  calculateVerticalExtent: (scale: number) => number;
}
