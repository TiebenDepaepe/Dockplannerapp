import { DockConfig } from '../types/dock';
import { DOCK_LENGTH } from './constants';
import { createZomerbergingYard } from './yardLayout';

const ZOMERBERGING_YARD = createZomerbergingYard();

// K2 and Zomerberging each have a winter counterpart: the same quay under
// another name, holding its own boats. They share one layout so the summer and
// winter maps cannot drift apart.
// K2 was 76m straight + a 76m curve turning 40°. It was lengthened at the tip
// to 180m by carrying the same curve on, so the bend keeps its radius and turns
// further. Saved boat positions are measured from the start and do not move.
const K2_STRAIGHT_LENGTH = 76;
const K2_DEGREES_PER_METER_OF_CURVE = 40 / 76;
const K2_CURVE_LENGTH = DOCK_LENGTH - K2_STRAIGHT_LENGTH;
const K2_VISITOR_SECTION_LENGTH = 50;

const K2_LAYOUT: Omit<DockConfig, 'id' | 'name'> = {
  type: 'straight-with-curve',
  totalLength: DOCK_LENGTH,
  width: 3,
  straightSectionLength: K2_STRAIGHT_LENGTH,
  curveSectionLength: K2_CURVE_LENGTH,
  curveAngleDegrees: K2_CURVE_LENGTH * K2_DEGREES_PER_METER_OF_CURVE,
  // Boat 1 is at the far tip of the curved section
  reverseNumbering: true,
  visitorSections: [
    {
      start: DOCK_LENGTH - K2_VISITOR_SECTION_LENGTH,
      length: K2_VISITOR_SECTION_LENGTH,
      label: 'Passanten steiger',
    },
  ],
};

const ZOMERBERGING_LAYOUT: Omit<DockConfig, 'id' | 'name'> = {
  type: 'yard',
  // For yard docks totalLength/width describe the paved area extent in meters
  totalLength: ZOMERBERGING_YARD.width,
  width: ZOMERBERGING_YARD.height,
  yard: ZOMERBERGING_YARD,
};

export const DOCKS: Record<string, DockConfig> = {
  'main-dock': {
    id: 'main-dock',
    name: 'K2',
    ...K2_LAYOUT,
  },
  'k2-winter': {
    id: 'k2-winter',
    name: 'K2 Winter',
    ...K2_LAYOUT,
  },
  'straight-dock': {
    id: 'straight-dock',
    name: 'Fou do',
    type: 'straight',
    totalLength: 205,
    width: 3,
    defaultOrientation: 'flipped',
    restrictedZones: [
      {
        start: 109.5,
        length: 23,
        type: 'private'
      },
      {
        start: 163.5,
        length: 6,
        type: 'clickable'
      }
    ]
  },
  'afsnee': {
    id: 'afsnee',
    name: 'Afsnee',
    type: 'segmented',
    totalLength: 159.2,
    width: 3,
    showIntervalLabels: false,
    restrictedZones: [
      {
        start: 45.2,
        length: 79.7,
        type: 'private'
      },
      {
        start: 21.4,
        length: 8.4,
        type: 'private'
      }
    ],
    segments: [
      { length: 117.2, angle: 0 },
      { length: 7.7, angle: 30 },
      { length: 15.1, angle: 60 },
      { length: 19.2, angle: 90 }
    ],
    fingerDocks: [
      {
        position: 48.7, // Center of 48.2 - 49.2
        width: 1.0,
        length: 6.0,
        side: 'left',
        leftLabel: '3m',
        rightLabel: '3m',
        leftSpace: 3.0,
        rightSpace: 3.0
      },
      {
        position: 65.7, // Center of 65.2 - 66.2
        width: 1.0,
        length: 7.5,
        side: 'left',
        leftLabel: '3m',
        rightLabel: '3.2m',
        leftSpace: 3.0,
        rightSpace: 3.2
      },
      {
        position: 72.9, // Center of 72.4 - 73.4
        width: 1.0,
        length: 7.5,
        side: 'left',
        leftLabel: '3.2m',
        rightLabel: '3.1m',
        leftSpace: 3.2,
        rightSpace: 3.1
      },
      {
        position: 80.0, // Center of 79.5 - 80.5
        width: 1.0,
        length: 7.5,
        side: 'left',
        leftLabel: '3.1m',
        rightLabel: '2.55m',
        leftSpace: 3.1,
        rightSpace: 2.55
      },
      {
        position: 86.1, // Center of 85.6 - 86.6
        width: 1.0,
        length: 5.1,
        side: 'left',
        hideRightMooringZone: true,
        leftLabel: '2.55m',
        leftSpace: 2.55
      },
      {
        position: 97.1, // Center of 96.6 - 97.6
        width: 1.0,
        length: 5.9,
        side: 'left',
        hideLeftMooringZone: true,
        rightLabel: '2.8m',
        rightSpace: 2.8
      },
      {
        position: 103.7, // Center of 103.2 - 104.2
        width: 1.0,
        length: 6.9,
        side: 'left',
        leftLabel: '2.8m',
        rightLabel: '2.8m',
        leftSpace: 2.8,
        rightSpace: 2.8
      },
      {
        position: 110.3, // Center of 109.8 - 110.8
        width: 1.0,
        length: 6.7,
        side: 'left',
        leftLabel: '2.8m',
        rightLabel: '2.7m',
        leftSpace: 2.8,
        rightSpace: 2.7
      },
      {
        position: 116.7, // Center of 116.2 - 117.2
        width: 1.0,
        length: 8.0,
        side: 'left',
        leftLabel: '2.7m',
        rightLabel: '3.35m',
        leftSpace: 2.7,
        rightSpace: 3.35
      },
      {
        position: 123.4,
        width: 1.0,
        length: 8.5,
        side: 'left',
        leftLabel: '3.35m',
        rightLabel: '2.6m',
        leftSpace: 3.35,
        rightSpace: 2.6
      }
    ]
  },
  'zomerberging': {
    id: 'zomerberging',
    name: 'Zomerberging',
    ...ZOMERBERGING_LAYOUT,
  },
  'zomerberging-winter': {
    id: 'zomerberging-winter',
    name: 'Droogparking Winter',
    ...ZOMERBERGING_LAYOUT,
  },
};
