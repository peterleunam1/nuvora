"use client"

import { Menu } from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { BrandLogo } from "../atoms/logo";
import { SimpleDropdown } from "../molecules/simple-drop-down";
import { NavLink } from "../molecules/nav-link";
import { useEffect, useState } from "react";

// Opciones de Features
const featureItems = [
  {
    label: "Beneficios",
    href: "#beneficios",
  },
  {
    label: "Funciones",
    href: "#funciones",
  },
  {
    label: "Nuestros clientes",
    href: "#clientes",
  },
  {
    label: "Prueba social",
    href: "#prueba-social",
  },
];

// Opciones de registro
const registerItems = [
  {
    label: "Tipo negocio",
    href: "/registro/negocio",
  },
  {
    label: "Tipo cliente",
    href: "/registro/cliente",
  },
];

export function Navbar() {
   const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const headerClassName: string = `
        sticky top-0 z-50
        w-full
        bg-white
        transition-all duration-300
        ${isScrolled ? "border-b border-gray-100" : "border-b border-transparent"}
      `
  return (
    <header
      className={headerClassName}
    >
      <nav
        aria-label="Navegación principal"
        className="
          mx-auto flex h-18 max-w-7xl
          items-center justify-between
          px-6 md:px-8
        "
      >
        {/* LOGO */}
        <BrandLogo />

        {/* NAVEGACIÓN CENTRAL */}
        <div
          className="
        hidden md:flex
          items-center gap-7
    
        "
        >
          <SimpleDropdown
            label="Características"
            items={featureItems}
            align="start"
            minWidth="150px"
          />
          <NavLink href="#contactanos">Contáctanos</NavLink>
        </div>

        {/* ACCIONES DERECHA */}
        <div className="hidden md:flex items-center gap-6">
          <NavLink href="/login">Iniciar sesión</NavLink>

          <SimpleDropdown
            label="Registrarse"
            items={registerItems}
            align="end"
            minWidth="155px"
          />
        </div>

        {/* MENÚ MÓVIL */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger>
              <div
                aria-label="Abrir menú de navegación"
                className="
                  flex h-9 w-9
                  items-center justify-center
                  rounded-lg
                  cursor-pointer
                  text-[#0F3D3E]
                  transition-colors
                  hover:bg-[#EAF1EF]
                "
              >
                <Menu size={21} strokeWidth={1.7} />
              </div>
            </SheetTrigger>

            <SheetContent
              side="right"
              className="w-72.5 border-gray-100 bg-white"
            >
              <SheetHeader className="text-left">
                <SheetTitle>
                  <BrandLogo width={110} />
                </SheetTitle>
              </SheetHeader>

              <div className="flex flex-col gap-6 px-6">
                <div className="flex flex-col gap-4">
                  <p
                    className="
                    text-[10px] font-semibold
                    uppercase tracking-widest
                    text-gray-400
                  "
                  >
                    Explora
                  </p>

                  {featureItems.map((item) => (
                    <NavLink key={item.href} href={item.href}>
                      {item.label}
                    </NavLink>
                  ))}

                  <NavLink href="/nosotros">Nosotros</NavLink>

                  <NavLink href="/contactanos">Contáctanos</NavLink>
                </div>

                <div className="border-t border-gray-100" />

                <div className="flex flex-col gap-4">
                  <p
                    className="
                    text-[10px] font-semibold
                    uppercase tracking-widest
                    text-gray-400
                  "
                  >
                    Tu cuenta
                  </p>

                  <NavLink href="/login">Iniciar sesión</NavLink>

                  <NavLink href="/registro/negocio">
                    Registro tipo negocio
                  </NavLink>

                  <NavLink href="/registro/cliente">
                    Registro tipo cliente
                  </NavLink>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
