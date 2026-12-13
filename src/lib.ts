export const fmt = (d: Date) => d.toLocaleDateString('en-AU', { month: 'long', year: 'numeric' });
export const roman = (n: number) => {
  const map: [number, string][] = [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
  let out = ''; for (const [v, s] of map) while (n >= v) { out += s; n -= v; } return out;
};
export const shapeOf = (w: number, h: number) => (w / h > 1.15 ? 'landscape' : w / h < 0.87 ? 'portrait' : 'square');
