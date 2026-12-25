import { getDarkenColor } from "@/shared/utils";
import Image from "next/image";

type BrandVisualProps = {
  initials?: string;
  image?: string;
  background?: string;
  alt?: string;
};


export default function BrandVisual({
  initials,
  image,
  background = "#EAF1EF",
  alt = "Imagen del negocio",
}: BrandVisualProps) {
  const initialsColor = getDarkenColor(background);

  return (
    <div
      className="flex h-40 w-full items-center justify-center overflow-hidden rounded-xl"
      style={{ backgroundColor: background }}
    >
      {image ? (
        <Image
          src={image}
          alt={alt}
          width={160}
          height={160}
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