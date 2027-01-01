import { Logo } from "@/components/atoms";
import { NavLink } from "@/components/molecules";

export default function AuthNavbar() {
  return (
    <header className="relative z-10 flex items-center justify-between px-6 md:px-10 lg:px-16">
      <Logo />
      <NavLink href="/#contactanos">Contáctanos</NavLink>
    </header>
  );
}
