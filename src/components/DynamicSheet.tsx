"use client"

import * as React from "react"

import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { DynamicSheetProps } from "@/interfaces"

export function DynamicSheet({
  open,
  defaultOpen,
  onOpenChange,
  side = "right",
  trigger,
  triggerClassName,
  triggerLabel = "Open",
  title,
  description,
  children,
  footer,
  contentClassName,
}: DynamicSheetProps) {
  return (
    <Sheet open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      <SheetTrigger asChild>
        {trigger ?? (
          <Button className={triggerClassName}>{triggerLabel}</Button>
        )}
      </SheetTrigger>
      <SheetContent side={side} className={cn("p-6", contentClassName)}>
        {(title || description) && (
          <SheetHeader>
            {title ? <SheetTitle>{title}</SheetTitle> : null}
            {description ? (
              <SheetDescription>{description}</SheetDescription>
            ) : null}
          </SheetHeader>
        )}
        <div className="mt-4">{children}</div>
        {footer ? <SheetFooter className="mt-6">{footer}</SheetFooter> : null}
      </SheetContent>
    </Sheet>
  )
}

export default DynamicSheet


