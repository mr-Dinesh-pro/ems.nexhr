"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getAvatarColor, getInitials } from "@/lib/formatters";
import { cn } from "@/lib/utils";

interface EmployeeAvatarProps {
  name: string;
  image?: string;
  size?: "sm" | "default" | "lg";
  className?: string;
}

export function EmployeeAvatar({
  name,
  image,
  size = "default",
  className,
}: EmployeeAvatarProps) {
  const colorClass = getAvatarColor(name);
  const sizeClass =
    size === "sm"
      ? "size-7 text-[11px]"
      : size === "lg"
        ? "size-14 text-base"
        : "size-8 text-xs";

  return (
    <Avatar className={cn(sizeClass, "shrink-0", className)}>
      {image ? <AvatarImage src={image} alt={name} /> : null}
      <AvatarFallback className={cn(colorClass, "font-semibold")}>
        {getInitials(name)}
      </AvatarFallback>
    </Avatar>
  );
}
