
import { ArrowUpRight } from "lucide-react";
import { Typography } from "../atoms/typography";

const footerLinks = [
  { label: "Funciones", href: "#funciones" },
  { label: "Beneficios", href: "#beneficios" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Contacto", href: "#contacto" },
];

export function SiteFooter() {
  return (
    <footer className="bg-[#0F3D3E] text-white">
      <div className="
        mx-auto max-w-7xl
        px-6 pt-12
        sm:px-10 sm:pt-14
        lg:px-12
      ">

        {/* Main footer */}
        <div className="
          flex flex-col gap-10
          border-b border-white/15
          pb-10
          md:flex-row md:items-start
          md:justify-between
        ">

          {/* Brand */}
          <div className="max-w-xs">
            <a
              href="#inicio"
              aria-label="Nuvora, ir al inicio"
              className="
                inline-flex items-center
                gap-2 text-2xl font-bold
                tracking-[-0.06em]
                text-white
              "
            >
              Nuvora
            </a>

            <Typography
              variant="description"
              className="
                mt-4 max-w-[260px]
                text-xs leading-relaxed
                text-white/60
              "
            >
              Finanzas inteligentes para tu negocio.
              Ten el control de tu dinero y toma mejores decisiones.
            </Typography>
          </div>

          {/* Navigation */}
          <div className="flex flex-col gap-4">
            <Typography
              as="span"
              variant="eyebrow"
              className="text-[#A4D8C9]"
            >
              Explora
            </Typography>

            <nav
              aria-label="Navegación del pie de página"
              className="flex flex-col gap-3"
            >
              {footerLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="
                    w-fit text-xs text-white/70
                    transition-colors duration-200
                    hover:text-white
                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-[#A4D8C9]
                    rounded-sm
                  "
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact CTA */}
          <div className="flex flex-col gap-3">
            <Typography
              as="span"
              variant="eyebrow"
              className="text-[#A4D8C9]"
            >
              ¿Tienes preguntas?
            </Typography>

            <a
              href="#contacto"
              className="
                group inline-flex w-fit
                items-center gap-2
                text-sm font-medium text-white
                transition-colors duration-200
                hover:text-[#A4D8C9]
              "
            >
              Hablemos de tu negocio

              <ArrowUpRight
                size={15}
                className="
                  transition-transform duration-300
                  group-hover:-translate-y-0.5
                  group-hover:translate-x-0.5
                "
              />
            </a>
          </div>
        </div>

        {/* Bottom footer */}
        <div className="
          flex flex-col gap-3
          py-6
          sm:flex-row sm:items-center
          sm:justify-between
        ">
          <span className="text-[11px] text-white/50">
            © 2026 Nuvora. Todos los derechos reservados.
          </span>

          <span className="text-[11px] text-white/50">
            Finanzas inteligentes para tu negocio.
          </span>
        </div>

      </div>
    </footer>
  );
}
