'use client'
import { Button } from "../atoms/button";
import { Typography } from "../atoms/typography";

type CTACardProps = {
  eyebrow: string;
  title: string;
  description: string;
  buttonText: string;
  onClick?: () => void;
};

export function CTACard({
  eyebrow,
  title,
  description,
  buttonText,
  onClick,
}: CTACardProps) {
  return (
    <article className="flex min-h-[390px] flex-col justify-between rounded-2xl bg-[#0F3D3E] p-7 text-white">
      <div className="space-y-5">
        <Typography
          variant="eyebrow"
          className="text-white/60"
        >
          {eyebrow}
        </Typography>

        <h3 className="max-w-xs text-2xl font-semibold leading-tight tracking-tight">
          {title}
        </h3>

        <p className="max-w-xs text-sm leading-relaxed text-white/70">
          {description}
        </p>
      </div>

      <Button variant="light" onClick={onClick} className="self-start">
        {buttonText} <span aria-hidden="true">→</span>
      </Button>
    </article>
  );
}