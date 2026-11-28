// Queries about the special zones along a dock

import { BoatData, DockConfig } from '../types/dock';

// A stretch of a boat, in meters from its start (its lowest dock position)
export interface BoatSpan {
  from: number;
  to: number;
}

// The parts of a boat that lie inside the dock's visitor sections
export function getVisitorSectionSpans(boat: BoatData, config: DockConfig): BoatSpan[] {
  // Boats on a finger dock are drawn at the finger, not along the main dock
  if (!config.visitorSections || boat.mooringType === 'finger') return [];

  const boatStart = boat.position;
  const boatEnd = boat.position + boat.length;

  const spans: BoatSpan[] = [];
  for (const section of config.visitorSections) {
    const from = Math.max(boatStart, section.start);
    const to = Math.min(boatEnd, section.start + section.length);
    if (to > from) spans.push({ from: from - boatStart, to: to - boatStart });
  }
  return spans;
}
