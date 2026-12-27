import type { ChangeEvent } from "react";

type RadioButtonProps = {
  id: string;
  name: string;
  value: string;
  checked: boolean;
  onChange: (value: string) => void;
  disabled?: boolean;
};

export default function RadioButton({
  id,
  name,
  value,
  checked,
  onChange,
  disabled = false,
}: RadioButtonProps) {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value);
  };

  return (
    <input
      id={id}
      name={name}
      type="radio"
      value={value}
      checked={checked}
      onChange={handleChange}
      disabled={disabled}
      className="h-5 w-5 shrink-0 cursor-pointer appearance-none rounded-full border-2 border-[#C8D0CC] bg-white transition-all duration-200 checked:border-[#0F3D3E] checked:bg-[#0F3D3E] checked:shadow-[inset_0_0_0_4px_white] focus-visible:ring-4 focus-visible:ring-[#0F3D3E]/10 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
    />
  );
}
