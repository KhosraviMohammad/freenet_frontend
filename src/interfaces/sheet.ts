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
