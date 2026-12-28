import { ChevronDown } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Typography } from "../atoms";
import { DropdownItem } from "@/features/landing/types";

type SimpleDropdownProps = {
  label: string;
  items: DropdownItem[];
  align?: "start" | "center" | "end";
  minWidth?: string;
  onSelect?: (value: string) => void;
  className?: string;
};

export default function SimpleDropdown({
  label,
  items,
  align = "start",
  minWidth = "150px",
  onSelect,
}: SimpleDropdownProps) {
  const triggerClasses: string = `group flex w-full cursor-pointer items-center gap-1 rounded-sm text-gray-500 transition-colors duration-200 hover:text-[#0F3D3E] focus-visible:ring-2 focus-visible:ring-[#0F3D3E]/20 focus-visible:outline-none`;
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="w-full! text-left">
        <div className={triggerClasses}>
          <Typography
            as="span"
            variant="description"
            className="w-full text-sm font-normal transition-all duration-200 group-hover:font-bold"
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
            key={item.value ?? item.href}
            className="cursor-pointer rounded-md px-2.5 py-2 text-sm font-normal text-gray-600 transition-colors outline-none focus:bg-[#EAF1EF] focus:text-[#0F3D3E]"
            onClick={() => onSelect?.(item.value ?? item.href)}
          >
            {item.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
