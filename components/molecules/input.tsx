
import {
  forwardRef,
  type InputHTMLAttributes,
} from "react";
import { Typography } from "../atoms";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
  helperText?: string;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      helperText,
      id,
      className = "",
      ...props
    },
    ref
  ) => {
    const inputId = id ?? props.name ?? "input";

    return (
      <div className="flex w-full flex-col gap-2">
        <label
          htmlFor={inputId}
          className="text-xs font-semibold text-[#17211F]"
        >
          {label}
        </label>

        <input
          ref={ref}
          id={inputId}
          aria-invalid={Boolean(error)}
          aria-describedby={
            error
              ? `${inputId}-error`
              : helperText
                ? `${inputId}-helper`
                : undefined
          }
          className={`
            h-11 w-full rounded-xl
            border bg-white px-3
            text-xs text-[#17211F]
            placeholder:text-[#9AA49F]
            outline-none
            transition-all duration-200 ease-out
            focus:border-[#0F3D3E]
            focus:ring-2 focus:ring-[#0F3D3E]/10
            disabled:cursor-not-allowed
            disabled:bg-gray-100
            ${
              error
                ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                : "border-[#D5DEDA]"
            }
            ${className}
          `}
          {...props}
        />

        {error && (
          <Typography
            as="span"
            variant="description"
            id={`${inputId}-error`}
            className="text-[11px] text-red-600"
          >
            {error}
          </Typography>
        )}

        {!error && helperText && (
          <Typography
            as="span"
            variant="description"
            id={`${inputId}-helper`}
            className="text-[11px] text-[#89938F]"
          >
            {helperText}
          </Typography>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
export default Input;