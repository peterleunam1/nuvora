type BrandVisualProps = {
  initials?: string;
  image?: string;
  background?: string;
  alt?: string;
};

function darkenColor(hex: string, amount = 0.6) {
  const normalized = hex.replace("#", "");

  const r = parseInt(normalized.substring(0, 2), 16);
  const g = parseInt(normalized.substring(2, 4), 16);
  const b = parseInt(normalized.substring(4, 6), 16);

  const darken = (value: number) =>
    Math.round(value * (1 - amount));

  return `rgb(${darken(r)}, ${darken(g)}, ${darken(b)})`;
}

export function BrandVisual({
  initials,
  image,
  background = "#EAF1EF",
  alt = "Imagen del negocio",
}: BrandVisualProps) {
  const initialsColor = darkenColor(background);

  return (
    <div
      className="flex h-40 w-full items-center justify-center overflow-hidden rounded-xl"
      style={{ backgroundColor: background }}
    >
      {image ? (
        <img
          src={image}
          alt={alt}
          className="h-full w-full object-cover"
        />
      ) : (
        <span
          className="text-4xl font-bold tracking-tight"
          style={{ color: initialsColor }}
        >
          {initials}
        </span>
      )}
    </div>
  );
}