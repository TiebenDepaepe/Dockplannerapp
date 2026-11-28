import { DockConfig, DockDimensions, DockGeometry } from '../types/dock';
import { calculateDockScale } from './dockGeometry';

// Constants for layout
const DOCK_Y_OFFSET = 100;
// Space kept free below the lowest point of the dock (shadow, labels)
const DOCK_BOTTOM_MARGIN = 60;
// The dock may move up to this fraction of the height to make room for a
// deep curve; above it the boat name labels would run out of room
const MIN_DOCK_START_RATIO = 0.4;
// Extra right-hand margin for curved docks, as a fraction of the width
const CURVED_DOCK_EXTRA_RIGHT_MARGIN = 0.025;

export function calculateCanvasDimensions(
  geometry: DockGeometry,
  dockConfig: DockConfig,
  width: number,
  height: number
): DockDimensions {
  let widthRatio = 0.9;
  // Reduce scale for Afsnee to allow more margin
  if (dockConfig.id === 'afsnee') {
    widthRatio = 0.8;
  }
  // On a curved dock (K2) the boat name labels near the tip sit to the right
  // of the boats, so keep some extra room on the right only
  const extraRightMargin =
    dockConfig.type === 'straight-with-curve' ? CURVED_DOCK_EXTRA_RIGHT_MARGIN : 0;
  widthRatio -= extraRightMargin;
  
  let dockScale = calculateDockScale(geometry, width, widthRatio);

  // Position dock lower to show 70% water, 30% land
  let dockStartY = height * 0.65;
  
  // Special adjustment for Afsnee dock which extends significantly downwards
  if (dockConfig.id === 'afsnee') {
    // Move up by 10% as requested (0.65 -> 0.55)
    dockStartY = height * 0.55;
  }

  // A dock that curves downwards (e.g. K2) can run off the bottom of a wide,
  // short canvas. Move it up first; if that is not enough, shrink it.
  const dropMetersAtScale1 =
    geometry.calculateVerticalExtent(1) + dockConfig.width / 2;
  const lowestY = (scale: number, startY: number) =>
    startY + dropMetersAtScale1 * scale + DOCK_BOTTOM_MARGIN;
  if (lowestY(dockScale, dockStartY) > height) {
    dockStartY = Math.max(
      height * MIN_DOCK_START_RATIO,
      height - DOCK_BOTTOM_MARGIN - dropMetersAtScale1 * dockScale
    );
    if (lowestY(dockScale, dockStartY) > height) {
      dockScale = (height - DOCK_BOTTOM_MARGIN - dockStartY) / dropMetersAtScale1;
    }
  }

  const dockThickness = dockConfig.width * dockScale;
  const verticalExtent = geometry.calculateVerticalExtent(dockScale);
  
  const waterHeight = dockStartY + DOCK_Y_OFFSET + verticalExtent + dockThickness / 2;

  // Calculate horizontal positioning
  const horizontalExtent = geometry.calculateHorizontalExtent(dockScale);
  // Centred, then shifted left so the extra margin ends up on the right only
  const dockStartX = (width - horizontalExtent) / 2 - (extraRightMargin * width) / 2;

  return { waterHeight, dockStartX, dockStartY, dockScale, dockThickness };
}
