export const EMOTION_COLORS = {
  calm: '#B5C9CA',
  warm: '#E8C9A0',
  vitality: '#9BAF8C',
  dusk: '#B8A9C9',
  dawn: '#E8C9C9',
} as const;

export type EmotionKey = keyof typeof EMOTION_COLORS;

// index 0 (平静) -> index 10 (高压)
export const STRESS_COLORS = [
  '#B5C9CA',
  '#BECCC4',
  '#C7CFBE',
  '#D0D2B8',
  '#D9D4B2',
  '#E2D7AC',
  '#E8C9A0',
  '#E8BFA0',
  '#E8B5A0',
  '#E8ABA0',
  '#E8A0A0',
];

export function stressColor(level: number): string {
  const idx = Math.max(0, Math.min(10, Math.round(level)));
  return STRESS_COLORS[idx];
}

// route -> ambient mood tint, used by Layout's oil-painting background
export const ROUTE_MOOD: Record<string, string> = {
  '/login': EMOTION_COLORS.vitality,
  '/': EMOTION_COLORS.warm,
  '/awareness': EMOTION_COLORS.calm,
  '/solve': EMOTION_COLORS.vitality,
  '/relax': EMOTION_COLORS.dusk,
  '/review': EMOTION_COLORS.dawn,
};
