import { FinancePreview } from "../molecules/finance-preview/finance-preview";
import { HeroContent } from "../molecules/hero-content";


type HeroSectionProps = {
  onStart?: () => void;
};

export function HeroSection({ onStart }: HeroSectionProps) {
  return (
    <section className="
      w-full
      overflow-hidden
    ">
      <div className="
        mx-auto
        grid
        max-w-7xl
        grid-cols-1
        items-center
        gap-12
        px-6
        py-8
        sm:px-10
        lg:grid-cols-2
        lg:gap-16
        lg:px-12
        lg:py-15
      ">

        {/* Left: Content */}
        <div className="order-1">
          <HeroContent onStart={onStart} />
        </div>

        {/* Right: Visual */}
        <div className="order-2 w-full">
          <FinancePreview />
        </div>

      </div>
    </section>
  );
}
