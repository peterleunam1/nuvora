import Image from "next/image";

type BrandLogoProps = {
  href?: string;
  width?: number;
};

export default function BrandLogo({ href = "/", width = 112 }: BrandLogoProps) {
  const height: number = width / 3.5;
  return (
    <a
      href={href}
      aria-label="Nuvora - Inicio"
      className="inline-flex shrink-0 items-center"
    >
      <Image
        src="/nuvora.png"
        alt="Nuvora"
        width={width}
        height={height}
        className="h-auto object-contain"
      />
    </a>
  );
}
