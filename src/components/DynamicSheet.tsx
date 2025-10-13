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
  SheetClose,
} from "@/components/ui/sheet"
import { Button, buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export type DynamicSheetSide = "top" | "bottom" | "left" | "right"

export interface DynamicSheetProps {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  side?: DynamicSheetSide
  /**
   * Optional: provide a custom trigger. If omitted, a default button is used.
   */
  trigger?: React.ReactNode
  triggerClassName?: string
  triggerLabel?: string
  title?: React.ReactNode
  description?: React.ReactNode
  /**
   * Main content inside the sheet body.
   */
  children?: React.ReactNode
  /**
   * Optional footer actions; if omitted, no footer is rendered.
   */
  footer?: React.ReactNode
  /**
   * Provide a className for SheetContent to adjust sizing or padding.
   */
  contentClassName?: string
}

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


