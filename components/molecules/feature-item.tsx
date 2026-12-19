import type { LucideIcon } from "lucide-react";
import { FeatureIcon } from "../atoms/feature-icon";
import { Typography } from "../atoms/typography";

type FeatureItemProps = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export function FeatureItem({
  icon,
  title,
  description,
}: FeatureItemProps) {
  return (
    <article className="flex flex-col items-start gap-3">
      <FeatureIcon icon={icon} />

      <div className="space-y-1.5">
        <Typography
          as="h3"
          variant="title"
          className="text-sm font-semibold"
        >
          {title}
        </Typography>

        <Typography
          variant="description"
          className="text-xs leading-relaxed"
        >
          {description}
        </Typography>
      </div>
    </article>
  );
}