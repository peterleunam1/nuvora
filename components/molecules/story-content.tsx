import { Badge } from "../atoms/badge";
import { Typography } from "../atoms/typography";

type StoryContentProps = {
  location: string;
  title: string;
  description: string;
  href?: string;
};

export function StoryContent({
  location,
  title,
  description,
  href,
}: StoryContentProps) {
  return (
    <div className="flex flex-1 flex-col items-start gap-3">
      <Badge>{location}</Badge>

      <Typography as="h3" variant="title">
        {title}
      </Typography>

      <Typography variant="description">
        {description}
      </Typography>

      {href && (
        <a
          href={href}
          className="mt-auto pt-2 text-xs font-semibold text-[#0F3D3E] transition-opacity hover:opacity-60"
        >
          Conoce más <span aria-hidden="true">→</span>
        </a>
      )}
    </div>
  );
}