import FinancePreview from "./finance-preview/finance-preview";
import HeroContent from "./hero-content";

type HeroSectionProps = {
  onStart?: () => void;
};

export default function HeroSection({ onStart }: HeroSectionProps) {
  return (
    <section className="w-full overflow-hidden">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 py-8 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:pt-8 lg:pb-12">
        <div className="order-1">
          <HeroContent onStart={onStart} />
        </div>
        <div className="order-2 w-full">
          <FinancePreview />
        </div>
      </div>
    </section>
  );
}
