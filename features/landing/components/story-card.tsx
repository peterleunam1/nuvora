import { Card } from "@/components/atoms";
import { BrandVisual } from "@/components/molecules";
import StoryContent from "./story-content";

export type StoryCardProps = {
  initials?: string;
  image?: string;
  background?: string;
  location: string;
  title: string;
  description: string;
  href?: string;
};

export default function StoryCard({
  initials,
  image,
  background,
  location,
  title,
  description,
  href,
}: StoryCardProps) {
  return (
    <Card>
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
    </Card>
  );
}