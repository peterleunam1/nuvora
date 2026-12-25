export function getDarkenColor(hex: string, amount = 0.6) {
  const normalized = hex.replace("#", "");

  const r = parseInt(normalized.substring(0, 2), 16);
  const g = parseInt(normalized.substring(2, 4), 16);
  const b = parseInt(normalized.substring(4, 6), 16);

  const darken = (value: number) =>
    Math.round(value * (1 - amount));

  return `rgb(${darken(r)}, ${darken(g)}, ${darken(b)})`;
}