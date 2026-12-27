"use client";

import { Menu } from "lucide-react";

import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

import { useState } from "react";
import { Logo } from "../../../components/atoms";
import { CustomDialog, NavLink, SimpleDropdown } from "../../../components/molecules";
import { featureItems } from "../constants";
import RegisterTypeForm from "./register-dialog-content";
import { useRouter } from "next/navigation";
import { AccountType } from "@/shared/types";
import { useScroll } from "@/shared/hooks";

export default function Navbar() {
  const [open, setOpen] = useState<boolean>(false);
  const router = useRouter();
  const { isScrolled } = useScroll({ threshold: 10 });

  const handleContinue = (accountType: AccountType) => {
    setOpen(false);
    router.push(`/register/${accountType}`);
  };

  const handleOpenModal = () => setOpen(true);

  const dispatchModal = (open: boolean) => setOpen(open);

  const headerClasses: string = `
        sticky top-0 z-50
        w-full
        bg-white
        transition-all duration-300
        ${isScrolled ? "border-b border-gray-100" : "border-b border-transparent"}
      `;

  return (
    <>
      <header className={headerClasses}>
        <nav
          aria-label="Navegación principal"
          className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 md:px-8"
        >
          <Logo />

          <div className="hidden items-center gap-7 md:flex">
            <SimpleDropdown
              label="Características"
              items={featureItems}
              align="start"
              minWidth="150px"
            />
            <NavLink href="#contactanos">Contáctanos</NavLink>
          </div>

          <div className="hidden items-center gap-6 md:flex">
            <NavLink href="/login">Iniciar sesión</NavLink>
            <span className="cursor-pointer">
              <NavLink onClick={handleOpenModal}>Registrarse</NavLink>
            </span>
          </div>

          <div className="md:hidden">
            <Sheet>
              <SheetTrigger>
                <div
                  aria-label="Abrir menú de navegación"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[#0F3D3E] transition-colors hover:bg-[#EAF1EF]"
                >
                  <Menu size={21} strokeWidth={1.7} />
                </div>
              </SheetTrigger>

              <SheetContent side="right" className="w-72.5 border-gray-100 bg-white">
                <SheetHeader className="text-left">
                  <SheetTitle>
                    <Logo width={110} />
                  </SheetTitle>
                </SheetHeader>

                <div className="flex flex-col gap-6 px-6">
                  <div className="flex flex-col gap-4">
                    <p className="text-[10px] font-semibold tracking-widest text-gray-400 uppercase">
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
                    <p className="text-[10px] font-semibold tracking-widest text-gray-400 uppercase">
                      Tu cuenta
                    </p>

                    <NavLink href="/login">Iniciar sesión</NavLink>

                    <NavLink href="/registro/negocio">Registro tipo negocio</NavLink>

                    <NavLink href="/registro/cliente">Registro tipo cliente</NavLink>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </nav>
      </header>
      <CustomDialog
        open={open}
        onOpenChange={dispatchModal}
        title="Únete a Nuvora"
        description="¿Cómo quieres utilizar Nuvora?"
        showCloseButton
        className="w-1/2 max-w-10 rounded-2xl p-6 sm:p-8"
      >
        <RegisterTypeForm onContinue={handleContinue} />
      </CustomDialog>
    </>
  );
}
