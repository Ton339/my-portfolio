"use client";

import type { ComponentProps, MouseEvent } from "react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

// Card with a soft blue glow that follows the pointer on hover
export function SpotlightCard({
  className,
  onMouseMove,
  ...props
}: ComponentProps<typeof Card>) {
  function handleMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
    onMouseMove?.(e);
  }

  return (
    <Card
      onMouseMove={handleMove}
      className={cn(
        "spotlight bg-card ring-accent-blue/15 transition-shadow duration-300 hover:ring-accent-blue/40",
        className
      )}
      {...props}
    />
  );
}
