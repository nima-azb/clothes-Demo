import * as React from "react";
import { cn } from "../utils/cn";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
}

/**
 * RTL-aware text input atom with optional start/end icon slots and error state.
 */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, hasError = false, startIcon, endIcon, ...props }, ref) => {
    return (
      <div className="relative flex items-center w-full">
        {startIcon && (
          <span className="pointer-events-none absolute start-3.5 text-muted-foreground flex items-center">
            {startIcon}
          </span>
        )}
        <input
          ref={ref}
          className={cn(
            "w-full h-11 rounded-md border bg-surface px-3.5 text-sm text-foreground placeholder:text-muted-foreground",
            "transition-colors focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent",
            "disabled:cursor-not-allowed disabled:opacity-50",
            hasError ? "border-destructive focus:ring-destructive/30 focus:border-destructive" : "border-border",
            startIcon && "ps-10",
            endIcon && "pe-10",
            className
          )}
          {...props}
        />
        {endIcon && (
          <span className="absolute end-3.5 text-muted-foreground flex items-center">
            {endIcon}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean;
}

/**
 * RTL-aware multiline textarea atom.
 */
export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, hasError = false, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={cn(
          "w-full min-h-[110px] rounded-md border bg-surface p-3.5 text-sm text-foreground placeholder:text-muted-foreground",
          "transition-colors focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent",
          "disabled:cursor-not-allowed disabled:opacity-50",
          hasError ? "border-destructive focus:ring-destructive/30 focus:border-destructive" : "border-border",
          className
        )}
        {...props}
      />
    );
  }
);

Textarea.displayName = "Textarea";
