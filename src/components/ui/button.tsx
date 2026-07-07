import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[5px] text-[13px] font-extrabold outline-none transition duration-200 ease-[cubic-bezier(.2,.8,.2,1)] focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-[#df111c] text-white shadow-[0_14px_32px_rgba(223,17,28,.28)] hover:bg-[#f01c27]",
        outlineRed: "border border-[#df111c]/45 bg-white/60 text-[#df111c] hover:bg-[#df111c] hover:text-white",
        outlineWhite: "border border-white/45 bg-transparent text-white hover:bg-white hover:text-[#08090d]",
        ghost: "bg-transparent text-current hover:bg-current/10",
      },
      size: {
        sm: "h-9 px-5",
        md: "h-11 px-6",
        lg: "h-[62px] px-9",
        icon: "h-10 w-10 rounded-full p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  };

export function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}
