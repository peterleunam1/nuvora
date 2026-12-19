import { StatItem } from "../atoms/stat-item";
import { Typography } from "../atoms/typography";
import { SectionHeader } from "../molecules/section-header";


type TrustStat = {
  value: string;
  label: string;
};

type TrustSectionProps = {
  stats: TrustStat[];
  quote: string;
  customerName: string;
  customerBusiness: string;
  customerLocation: string;
  avatarInitial?: string;
};

export function TrustSection({
  stats,
  quote,
  customerName,
  customerBusiness,
  customerLocation,
  avatarInitial = "N",
}: TrustSectionProps) {
  return (
    <section
      id="prueba-social"
      className="
        overflow-hidden
        bg-[#0F3D3E]
        px-6 py-20
        sm:px-10 sm:py-24
        lg:px-12 lg:py-28
      "
    >
      <div className="mx-auto max-w-300">

        {/* Section header */}
        <SectionHeader
          eyebrow="Confianza"
          title={
            <>
              Cada día, más negocios confían en Nuvora.
            </>
          }
          variant="section"
          theme="dark"
          className="max-w-2xl"
        />

        {/* Statistics */}
        <div
          className="
            mt-12 grid
            grid-cols-1 gap-8
            border-t border-white/10
            pt-8
            sm:grid-cols-3 sm:gap-6
            lg:mt-14 lg:pt-10
          "
        >
          {stats.map((stat, index) => (
            <StatItem
              key={`${stat.label}-${index}`}
              value={stat.value}
              label={stat.label}
            />
          ))}
        </div>

        {/* Testimonial */}
        <div
          className="
            mt-12 rounded-2xl
            border border-white/10
            bg-white/[0.055]
            p-6
            sm:mt-14 sm:p-8
            lg:mt-16
          "
        >
          <div className="flex flex-col gap-6">

            {/* Quote */}
            <Typography
              variant="description"
              className="
                max-w-4xl
                text-base font-medium
                leading-relaxed text-white
                sm:text-lg
              "
            >
              “{quote}”
            </Typography>

            {/* Customer identity */}
            <div className="flex items-center gap-3">
              <div
                className="
                  flex h-10 w-10 shrink-0
                  items-center justify-center
                  rounded-full
                  bg-[#A4D8C9]
                  text-sm font-bold
                  text-[#0F3D3E]
                "
              >
                {avatarInitial}
              </div>

              <div className="flex flex-col gap-0.5">
                <Typography
                  variant="description"
                  className="text-xs font-semibold text-white"
                >
                  {customerName}
                </Typography>

                <Typography
                  variant="description"
                  className="text-[11px] text-white/55"
                >
                  {customerBusiness}, {customerLocation}
                </Typography>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
