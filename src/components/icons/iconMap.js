export const iconMap = {
  cube: {
    paths: [
      { d: "M12 3 21 8v8l-9 5-9-5V8z" },
      { d: "m3 8 9 5 9-5M12 13v8M7.5 5.5l9 5v8M7.5 18.5v-8l9-5M3 12l9 5 9-5" },
    ],
  },
  wallet: {
    rects: [{ x: 3, y: 6, width: 18, height: 12, rx: 3 }],
    paths: [{ d: "M15 10h6" }],
    circles: [{ cx: 15.5, cy: 12, r: 1, fill: "currentColor", stroke: "none" }],
  },
  cards: {
    rects: [
      { x: 4, y: 6, width: 10, height: 13, rx: 2 },
      { x: 10, y: 4, width: 10, height: 13, rx: 2 },
    ],
    paths: [{ d: "M14 9l2 2 2-2" }],
  },
  sword: {
    paths: [{ d: "M4 20L20 4" }, { d: "M8 4h4l8 8v4" }, { d: "M6 14l4 4" }],
  },
  jump: {
    circles: [{ cx: 8, cy: 6, r: 2 }],
    paths: [{ d: "M8 8l3 3 4-2" }, { d: "M11 11l-2 6" }, { d: "M11 13l5 5" }],
  },
  bot: {
    rects: [{ x: 5, y: 7, width: 14, height: 11, rx: 3 }],
    paths: [{ d: "M12 4v3" }, { d: "M9 16h6" }],
    circles: [
      { cx: 9, cy: 12, r: 1, fill: "currentColor", stroke: "none" },
      { cx: 15, cy: 12, r: 1, fill: "currentColor", stroke: "none" },
    ],
  },
  book: {
    paths: [
      { d: "M5 5.5A3.5 3.5 0 0 1 8.5 2H20v17h-11A3.5 3.5 0 0 0 5.5 22H5z" },
      { d: "M8 6h8" },
      { d: "M8 10h6" },
    ],
  },
  bird: {
    paths: [
      { d: "M4 13c0-3.5 2.5-6 6-6 4 0 7 2.8 7 6.5S14.3 20 10.5 20 4 17.5 4 13z" },
      { d: "M12 10c1.5-1.5 3.2-2.3 5.5-2" },
    ],
    circles: [{ cx: 10, cy: 12, r: 0.9, fill: "currentColor", stroke: "none" }],
  },
  pepper: {
    paths: [
      { d: "M8 7c.3-2 1.7-3 3.6-3 1.6 0 2.7.6 3.4 1.9" },
      { d: "M15 7c2.2 1.5 3 4 1.8 7-1.4 3.6-4.4 5.8-8 5.1-2.8-.5-4.4-3.2-3.7-6.2C6 9.8 8.8 7 12 7" },
    ],
  },
  chart: {
    paths: [{ d: "M4 20V7" }, { d: "M10 20V11" }, { d: "M16 20V4" }, { d: "M22 20H2" }],
  },
  bowl: {
    paths: [
      { d: "M5 11h14a6 6 0 0 1-14 0z" },
      { d: "M8 18h8" },
      { d: "M9 7c0-1.8 1-3 2.6-3.7" },
      { d: "M13 8c0-1.5.8-2.5 2.2-3.2" },
      { d: "M15.5 10c.1-1.1.7-2 1.8-2.8" },
    ],
  },
  dice: {
    rects: [{ x: 4, y: 4, width: 16, height: 16, rx: 3 }],
    circles: [
      { cx: 9, cy: 9, r: 1, fill: "currentColor", stroke: "none" },
      { cx: 15, cy: 9, r: 1, fill: "currentColor", stroke: "none" },
      { cx: 12, cy: 12, r: 1, fill: "currentColor", stroke: "none" },
      { cx: 9, cy: 15, r: 1, fill: "currentColor", stroke: "none" },
      { cx: 15, cy: 15, r: 1, fill: "currentColor", stroke: "none" },
    ],
  },
  walk: {
    circles: [{ cx: 12, cy: 5, r: 2 }],
    paths: [
      { d: "M12 7.5l2.2 3-2 2.5" },
      { d: "M10 20l1.8-4.5" },
      { d: "M14 20l-1-3.8 3-2.3" },
      { d: "M8.2 12.8l3.4-1.3" },
    ],
  },
  cell: {
    circles: [
      { cx: 12, cy: 12, r: 8 },
      { cx: 8.4, cy: 9, r: 1.6, fill: "none" },
      { cx: 14.8, cy: 15, r: 1.2, fill: "none" },
    ],
    paths: [{ d: "M6.5 14.8c1.6 2.2 3.7 3.2 6.2 3.2 2.5 0 4.4-.8 5.8-2.5" }],
  },
  spiral: { paths: [{ d: "M12 4a8 8 0 1 0 8 8c0-2.9-2.2-5.2-5-5.2a4.2 4.2 0 1 0 4.2 4.2" }] },
  bomb: {
    circles: [{ cx: 11, cy: 13, r: 6 }],
    paths: [{ d: "M14 7l2-2" }, { d: "M16.2 3.5c1.2-.8 2.5-.5 3.3.4" }, { d: "M18 5.5l2-1" }],
  },
  road: {
    paths: [
      { d: "M5 20l3-16" },
      { d: "M19 20l-3-16" },
      { d: "M12 6v3" },
      { d: "M12 12v3" },
      { d: "M12 18v2" },
    ],
  },
  target: {
    circles: [
      { cx: 12, cy: 12, r: 8 },
      { cx: 12, cy: 12, r: 4 },
      { cx: 12, cy: 12, r: 1.4, fill: "currentColor", stroke: "none" },
    ],
  },
  pet: {
    circles: [
      { cx: 8, cy: 9, r: 2 },
      { cx: 16, cy: 9, r: 2 },
      { cx: 6, cy: 14, r: 1.8 },
      { cx: 18, cy: 14, r: 1.8 },
    ],
    paths: [{ d: "M9 17c0 2 1.2 3 3 3s3-1 3-3c0-1.6-1.2-3-3-3s-3 1.4-3 3z" }],
  },
  phone: {
    paths: [
      { d: "M8 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" },
      { d: "M10 6h4" },
    ],
    circles: [{ cx: 12, cy: 17, r: 1, fill: "currentColor", stroke: "none" }],
  },
  message: { paths: [{ d: "M5 6h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H11l-4 3v-3H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" }] },
  safari: { circles: [{ cx: 12, cy: 12, r: 8 }], paths: [{ d: "M15.8 8.2l-2 5.8-5.6 2" }, { d: "M8.2 15.8l2-5.8 5.6-2" }] },
  camera: {
    paths: [{ d: "M4 8h4l1.2-2h5.6L16 8h4a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z" }],
    circles: [{ cx: 12, cy: 14, r: 3.5 }],
  },
  targetLite: {
    circles: [
      { cx: 12, cy: 12, r: 7 },
      { cx: 12, cy: 12, r: 3.3 },
      { cx: 12, cy: 12, r: 1.2, fill: "currentColor", stroke: "none" },
    ],
  },
  kpiMonster: {
    rects: [{ x: 5, y: 6, width: 14, height: 12, rx: 4 }],
    circles: [
      { cx: 10, cy: 11, r: 1, fill: "currentColor", stroke: "none" },
      { cx: 14, cy: 11, r: 1, fill: "currentColor", stroke: "none" },
    ],
    paths: [{ d: "M9 15c1.1 1 2 1.4 3 1.4s1.9-.4 3-1.4" }],
  },
  overtimeMonster: {
    circles: [{ cx: 12, cy: 12, r: 8 }],
    paths: [{ d: "M12 8v4l3 2" }, { d: "M8.5 15.2c1-.8 2.1-1.2 3.5-1.2 1.4 0 2.5.4 3.5 1.2" }],
  },
  urgentMonster: {
    paths: [{ d: "M12 4l8 15H4z" }, { d: "M12 9v4" }, { d: "M12 16h.01" }],
  },
  coffeeTower: {
    paths: [{ d: "M6 9h10v8a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3z" }, { d: "M16 10h2a2 2 0 0 1 0 4h-2" }],
  },
  meetingTower: {
    rects: [{ x: 4, y: 6, width: 16, height: 11, rx: 3 }],
    paths: [{ d: "M8 18v2" }, { d: "M16 18v2" }, { d: "M9 11h6" }],
  },
  reportTower: {
    rects: [{ x: 6, y: 4, width: 12, height: 16, rx: 2 }],
    paths: [{ d: "M9 9h6" }, { d: "M9 13h5" }, { d: "M9 17h4" }],
  },
  copierTower: {
    rects: [{ x: 4, y: 6, width: 9, height: 12, rx: 2 }, { x: 11, y: 4, width: 9, height: 12, rx: 2 }],
    paths: [{ d: "M7 10h3" }, { d: "M14 8h3" }, { d: "M14 11h3" }],
  },
  slideTower: {
    rects: [{ x: 4, y: 6, width: 16, height: 12, rx: 2 }],
    paths: [{ d: "M8 14l2-3 2 2 3-4 1.5 2.2" }, { d: "M9 18v2" }, { d: "M15 18v2" }],
  },
  legalTower: {
    paths: [{ d: "M12 5v14" }, { d: "M6 8h12" }, { d: "M8 8l-2 4h4z" }, { d: "M16 8l-2 4h4z" }, { d: "M8 18h8" }],
  },
  internTower: {
    rects: [{ x: 5, y: 7, width: 14, height: 10, rx: 3 }],
    paths: [{ d: "M9 11h6" }, { d: "M8 18h8" }, { d: "M12 5v2" }],
  },
  laborTower: {
    paths: [{ d: "M6 18h12" }, { d: "M12 6l6 3-6 3-6-3z" }, { d: "M12 12v6" }],
  },
  budgetTower: {
    circles: [{ cx: 12, cy: 12, r: 7 }],
    paths: [{ d: "M9 9.5h5" }, { d: "M9 12h6" }, { d: "M9 14.5h4" }],
  },
  coinToy: {
    circles: [{ cx: 12, cy: 12, r: 7 }],
    paths: [{ d: "M9.5 12h5" }, { d: "M12 9.5v5" }],
  },
  baseHeart: {
    paths: [{ d: "M12 20s-7-4.6-7-9.3A4.2 4.2 0 0 1 12 8a4.2 4.2 0 0 1 7 2.7C19 15.4 12 20 12 20z" }],
  },
  waveBanner: {
    paths: [{ d: "M4 7h16l-2.5 5L20 17H4l2.5-5z" }],
  },
  castle: {
    paths: [
      { d: "M5 20V9" },
      { d: "M19 20V9" },
      { d: "M5 9l2-4 2 4 3-5 3 5 2-4 2 4" },
      { d: "M4 20h16" },
      { d: "M8 20v-5a4 4 0 0 1 8 0v5" },
      { d: "M9 12h.01" },
      { d: "M15 12h.01" },
    ],
  },
  adventurer: {
    circles: [{ cx: 12, cy: 7, r: 2.2 }],
    paths: [
      { d: "M8 21v-4.5l2.6-3.2" },
      { d: "M16 21v-4.5L15 14" },
      { d: "M10.6 13.3l1.5 1.7 1.8-2.5" },
      { d: "M8.5 11.4l3.4-2.4 3.6 1.9" },
      { d: "M17.8 9.2l-2.7 4.6" },
      { d: "M7.2 15.2l2.4 1.1" },
    ],
  },
  homePixel: {
    paths: [{ d: "M4 11l8-6 8 6" }, { d: "M6 10.5V20h12v-9.5" }, { d: "M10 20v-6h4v6" }],
  },
  bed: {
    rects: [{ x: 3, y: 12, width: 18, height: 6, rx: 1 }, { x: 5, y: 9, width: 6, height: 3, rx: 1 }],
    paths: [{ d: "M5 18v3" }, { d: "M19 18v3" }, { d: "M11 12h7" }],
  },
  scrollQuest: {
    paths: [
      { d: "M7 5h10a3 3 0 0 1 0 6H8a3 3 0 0 0 0 6h9" },
      { d: "M7 5v14" },
      { d: "M17 5v14" },
      { d: "M10 10h5" },
    ],
  },
  helmet: {
    paths: [
      { d: "M6 11a6 6 0 0 1 12 0v2H6z" },
      { d: "M8 13v3" },
      { d: "M16 13v3" },
      { d: "M10 9h4" },
      { d: "M8 18h8" },
    ],
  },
  moon: {
    paths: [{ d: "M16.8 4.8A8 8 0 1 0 19 17a6.2 6.2 0 1 1-2.2-12.2z" }],
  },
  sun: {
    circles: [{ cx: 12, cy: 12, r: 3.8 }],
    paths: [
      { d: "M12 2v3" },
      { d: "M12 19v3" },
      { d: "M2 12h3" },
      { d: "M19 12h3" },
      { d: "M5 5l2 2" },
      { d: "M17 17l2 2" },
      { d: "M5 19l2-2" },
      { d: "M17 7l2-2" },
    ],
  },
  gamepad: {
    paths: [
      { d: "M7 10h10a4 4 0 0 1 3.8 5.3l-.7 2A2.6 2.6 0 0 1 17.7 19h-2.2L13 16H11l-2.5 3H6.3a2.6 2.6 0 0 1-2.4-1.7l-.7-2A4 4 0 0 1 7 10z" },
      { d: "M8 13h3" },
      { d: "M9.5 11.5v3" },
    ],
    circles: [
      { cx: 16, cy: 13, r: 0.8, fill: "currentColor", stroke: "none" },
      { cx: 18, cy: 15, r: 0.8, fill: "currentColor", stroke: "none" },
    ],
  },
  dumbbell: {
    rects: [
      { x: 2, y: 9, width: 3, height: 6, rx: 1 },
      { x: 6, y: 7, width: 2, height: 10, rx: 1 },
      { x: 16, y: 7, width: 2, height: 10, rx: 1 },
      { x: 19, y: 9, width: 3, height: 6, rx: 1 },
    ],
    paths: [{ d: "M8 12h8" }],
  },
  gear: {
    circles: [{ cx: 12, cy: 12, r: 2.6 }],
    paths: [
      { d: "M12 4v2" },
      { d: "M12 18v2" },
      { d: "M4 12h2" },
      { d: "M18 12h2" },
      { d: "M6.3 6.3l1.4 1.4" },
      { d: "M16.3 16.3l1.4 1.4" },
      { d: "M6.3 17.7l1.4-1.4" },
      { d: "M16.3 7.7l1.4-1.4" },
      { d: "M9.4 9.4a3.7 3.7 0 0 1 5.2 0 3.7 3.7 0 0 1 0 5.2 3.7 3.7 0 0 1-5.2 0 3.7 3.7 0 0 1 0-5.2z" },
    ],
  },
  analyticsBars: {
    rects: [
      { x: 4, y: 12, width: 3, height: 8, rx: 1 },
      { x: 10, y: 8, width: 3, height: 12, rx: 1 },
      { x: 16, y: 5, width: 3, height: 15, rx: 1 },
    ],
    paths: [{ d: "M3 20h18" }],
  },
  boltPixel: {
    paths: [{ d: "M13 2L5 13h5l-1 9 8-11h-5l1-9z" }],
  },
  shieldBadge: {
    paths: [{ d: "M12 3l7 3v5c0 4.5-2.6 8-7 10-4.4-2-7-5.5-7-10V6l7-3z" }, { d: "M12 7v7" }, { d: "M9 10h6" }],
  },
  sparklesCore: {
    paths: [{ d: "M12 3l1.4 4.1L17.5 8.5l-4.1 1.4L12 14l-1.4-4.1L6.5 8.5l4.1-1.4z" }, { d: "M18.5 4.5l.6 1.6 1.6.6-1.6.6-.6 1.6-.6-1.6-1.6-.6 1.6-.6z" }, { d: "M5.5 14.5l.6 1.6 1.6.6-1.6.6-.6 1.6-.6-1.6-1.6-.6 1.6-.6z" }],
  },
  outfitClassic: {
    circles: [{ cx: 12, cy: 6.5, r: 2 }],
    paths: [{ d: "M8.5 20v-4.8l2.5-3h2l2.5 3V20" }, { d: "M8 11.5l4-2.2 4 2.2" }, { d: "M10.5 13.5l1.5 1.8 1.5-1.8" }],
  },
  outfitMoon: {
    circles: [{ cx: 12, cy: 7, r: 2 }],
    paths: [{ d: "M8.5 20v-4.6l2.3-2.9h2.4l2.3 2.9V20" }, { d: "M7.5 11.5c1.8-1.6 3-2.2 4.5-2.2s2.7.6 4.5 2.2" }, { d: "M17.5 5.2A3.1 3.1 0 1 0 19 11" }],
  },
  outfitKnight: {
    paths: [{ d: "M12 3l5 2.4v4.1c0 3.5-2 6.2-5 8.1-3-1.9-5-4.6-5-8.1V5.4z" }, { d: "M9.5 20v-3.6l2.5-2.4 2.5 2.4V20" }, { d: "M10 9.5h4" }],
  },
  titleLark: {
    paths: [{ d: "M6 14c0-3.3 2.4-5.8 5.8-5.8 3.7 0 6.2 2.6 6.2 5.8 0 3.5-2.8 5.8-6.3 5.8C8.5 19.8 6 17.2 6 14z" }, { d: "M12 4v3" }, { d: "M9 7l3-2 3 2" }],
    circles: [{ cx: 14.6, cy: 13, r: 0.8, fill: "currentColor", stroke: "none" }],
  },
  titleMonk: {
    paths: [{ d: "M6 6h12v14H6z" }, { d: "M9 3h6" }, { d: "M9 10h6" }, { d: "M9 14h6" }],
  },
  titleAngular: {
    paths: [{ d: "M12 3l6 2-1 11-5 5-5-5L6 5z" }, { d: "M9.5 15l2.5-7 2.5 7" }, { d: "M10.5 12.5h3" }],
  },
  titleDuel: {
    paths: [{ d: "M6 18h4l2-3 2 3h4" }, { d: "M8.5 6.5l3.5 3.5 3.5-3.5" }, { d: "M12 10v6" }],
  },
  badge7h: {
    circles: [{ cx: 12, cy: 12, r: 7 }],
    paths: [{ d: "M9 9.5h5l-3.5 5" }, { d: "M9.5 15h5" }],
  },
  badgeStreak: {
    paths: [{ d: "M12 3l6 3v5c0 4.1-2.3 7.1-6 9-3.7-1.9-6-4.9-6-9V6z" }, { d: "M10 9l2-3 2 3" }, { d: "M12 6v8" }],
  },
  badgeFocus: {
    circles: [{ cx: 12, cy: 12, r: 7 }, { cx: 12, cy: 12, r: 3.5 }],
    paths: [{ d: "M12 5v2" }, { d: "M12 17v2" }, { d: "M5 12h2" }, { d: "M17 12h2" }],
  },
  badgeWorkout: {
    rects: [{ x: 4, y: 9, width: 3, height: 6, rx: 1 }, { x: 17, y: 9, width: 3, height: 6, rx: 1 }],
    paths: [{ d: "M7 12h10" }, { d: "M9 9v6" }, { d: "M15 9v6" }],
  },
  badgePerfect: {
    paths: [{ d: "M12 3l2.6 5.3 5.9.9-4.2 4.1 1 5.8L12 16.3 6.7 19l1-5.8L3.5 9.2l5.9-.9z" }, { d: "M9.5 12.4l1.6 1.6 3.4-3.6" }],
  },
  star: {
    paths: [{ d: "M12 3l2.6 5.3 5.9.9-4.2 4.1 1 5.8L12 16.3 6.7 19l1-5.8L3.5 9.2l5.9-.9z" }],
  },
};
