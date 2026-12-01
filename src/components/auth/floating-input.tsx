"use client";

import EyeIcon from "@/components/icons/eye";
import EyeOffIcon from "@/components/icons/eye-off";
import { Button } from "@/components/ui/button";
import { cn } from "cn";
import { useState, type InputHTMLAttributes } from "react";

type FloatingInputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "id" | "type"
> & {
  id: string;
  label: string;
  type: InputHTMLAttributes<HTMLInputElement>["type"];
  showPasswordToggle?: boolean;
};

export default function FloatingInput({
  id,
  label,
  type,
  className,
  showPasswordToggle = type === "password",
  ...inputProps
}: FloatingInputProps) {
  const [showPassword, setShowPassword] = useState(false);
  const inputType =
    type === "password" && showPasswordToggle && showPassword ? "text" : type;

  return (
    <div className="relative font-cormorant">
      <input
        {...inputProps}
        id={id}
        type={inputType}

        placeholder=" "
        className={cn(
          "peer w-full border-b border-border bg-transparent px-0 py-1 text-lg leading-normal text-secondary outline-none focus:border-primary md:text-xl",
          type !== "password" && "xl:text-[24px]",
          className,
        )}
      />
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-0 top-1/2 w-full -translate-y-1/2 bg-background text-lg text-secondary transition-all duration-200 peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-lg peer-placeholder-shown:md:text-xl peer-focus:top-0 peer-focus:text-sm peer-focus:text-secondary peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:text-sm"
      >
        {label}
      </label>
      {showPasswordToggle && type === "password" && (
        <Button
          aria-label="Toggle password visibility"
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-0 top-0 bg-transparent p-1 text-secondary transition-none hover:bg-transparent focus:transition-none"
        >
          {showPassword ? <EyeOffIcon /> : <EyeIcon />}
        </Button>
      )}
    </div>
  );
}
