
import { ChevronDown } from "lucide-react";


import { Typography } from "../atoms/typography";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu";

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

export function SimpleDropdown({
  label,
  items,
  align = "start",
  minWidth = "150px",
}: SimpleDropdownProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <div
          className="
            group inline-flex items-center gap-1
            rounded-sm
            text-gray-500
            ease transition-colorsuration-200
            hover:text-[#0F3D3E]
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-[#0F3D3E]/20
            cursor-pointer
          "
        >
          <Typography
            as="span"
            variant="description"
            className="text-sm font-normal hover:font-bold ease duration-200"
          >
            {label}
          </Typography>

          <ChevronDown
            size={12}
            strokeWidth={1.5}
            className="
              transition-transform duration-200
              group-data-[state=open]:rotate-180
              mt-0.5
            "
          />
        </div>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align={align}
        sideOffset={12}
        style={{ minWidth }}
        className="
          z-50
          rounded-xl
          border border-gray-100
          bg-white
          p-1.5
          shadow-[0_4px_12px_rgba(0,0,0,0.10)]
          animate-in
          fade-in-0
          zoom-in-95
          duration-150
        "
      >
        {items.map((item) => (
          <DropdownMenuItem
            key={item.href}
            className="
              cursor-pointer
              rounded-md
              px-2.5
              py-2
              text-sm
              font-normal
              text-gray-600
              outline-none
              transition-colors
              focus:bg-[#EAF1EF]
              focus:text-[#0F3D3E]
            "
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
