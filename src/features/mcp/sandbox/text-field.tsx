import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export const TextField = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type = "text", ...props }, ref) => (
    <input
      ref={ref}
      type={type}
      className={cn(
        "border-hairline bg-code text-ink placeholder:text-subtle focus:border-accent-border h-[34px] w-full min-w-0 border px-2.5 text-[12.5px] outline-none",
        className
      )}
      {...props}
    />
  )
);
TextField.displayName = "TextField";
