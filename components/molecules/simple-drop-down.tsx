import { ChevronDown } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Typography } from "../atoms";

type DropdownItem = {
  label: string;
  href: string;
};

type SimpleDropdownProps = {
  label: string;
  items: DropdownItem[];
  align?: "start" | "center" | "end";
  minWidth?: string;
};

export default function SimpleDropdown({
  label,
  items,
  align = "start",
  minWidth = "150px",
}: SimpleDropdownProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <div className="group ease transition-colorsuration-200 inline-flex cursor-pointer items-center gap-1 rounded-sm text-gray-500 hover:text-[#0F3D3E] focus-visible:ring-2 focus-visible:ring-[#0F3D3E]/20 focus-visible:outline-none">
          <Typography
            as="span"
            variant="description"
            className="ease text-sm font-normal duration-200 hover:font-bold"
          >
            {label}
          </Typography>

          <ChevronDown
            size={12}
            strokeWidth={1.5}
            className="mt-0.5 transition-transform duration-200 group-data-[state=open]:rotate-180"
          />
        </div>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align={align}
        sideOffset={12}
        style={{ minWidth }}
        className="animate-in fade-in-0 zoom-in-95 z-50 rounded-xl border border-gray-100 bg-white p-1.5 shadow-[0_4px_12px_rgba(0,0,0,0.10)] duration-150"
      >
        {items.map((item) => (
          <DropdownMenuItem
            key={item.href}
            className="cursor-pointer rounded-md px-2.5 py-2 text-sm font-normal text-gray-600 transition-colors outline-none focus:bg-[#EAF1EF] focus:text-[#0F3D3E]"
          >
            <a href={item.href} className="w-full">
              {item.label}
            </a>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
