export interface Skill {
  id: string;
  name: string;
  hint: string;
  glyph: string;
}

// Plant/nature-themed names for each practice, used in the skillBook and the
// exportable weekly toolbox card.
export const SKILLS: Skill[] = [
  { id: 'breathing', name: '晨雾呼吸法', hint: '跟随光斑，缓慢呼吸', glyph: '🪶' },
  { id: 'muscle', name: '扎根术', hint: '大地支持，逐节放松', glyph: '✊' },
  { id: 'visualization', name: '溪石漂流术', hint: '看压力，如落叶入河', glyph: '🌊' },
  { id: 'awareness', name: '云影观察法', hint: '看压力，如看一片云', glyph: '🌲' },
  { id: 'solve', name: '林间三径', hint: '可控与不可控，分开安放', glyph: '🪨' },
];

export function skillById(id: string): Skill | undefined {
  return SKILLS.find((s) => s.id === id);
}

export const POEMS = [
  '风过林梢，不留痕迹，也不必留。',
  '心是一片湖，风来了，风走了，湖还在。',
  '你不必是山，做一棵会弯腰的树也很好。',
  '雨落下来，土地才记得如何柔软。',
  '每一片落叶，都曾用力生长过一整个季节。',
  '慢慢来，林间的路，本就没有尽头。',
  '呼吸是最短的旅程，也是最长久的归途。',
];

export function randomPoem(seed?: number): string {
  const idx = seed !== undefined ? seed % POEMS.length : Math.floor(Math.random() * POEMS.length);
  return POEMS[idx];
}
