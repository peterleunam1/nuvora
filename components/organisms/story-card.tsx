import { BrandVisual } from "../molecules/brand-visual";
import { StoryContent } from "../molecules/story-content";

export type StoryCardProps = {
  initials?: string;
  image?: string;
  background?: string;
  location: string;
  title: string;
  description: string;
  href?: string;
};

export function StoryCard({
  initials,
  image,
  background,
  location,
  title,
  description,
  href,
}: StoryCardProps) {
  return (
    <article className="flex h-full flex-col gap-4 rounded-2xl bg-white p-3 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
      <BrandVisual
        initials={initials}
        image={image}
        background={background}
        alt={title}
      />

      <div className="flex flex-1 flex-col px-2 pb-2">
        <StoryContent
          location={location}
          title={title}
          description={description}
          href={href}
        />
      </div>
    </article>
  );
}