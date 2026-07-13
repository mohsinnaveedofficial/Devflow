import { ReactNode } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";


export function DetailsSheet({
  open,
  onOpenChange,
  title,
  subtitle,
  icon,
  fields = [],
  children,
  footer,
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="bg-card border-border w-full sm:max-w-lg overflow-y-auto px-4">
        <SheetHeader>
          <div className="flex items-start gap-3">
            {icon && (
              <div className="size-11 rounded-xl bg-gradient-to-br from-violet to-electric grid place-items-center text-lg text-white shrink-0">
                {icon}
              </div>
            )}
            <div className="min-w-0">
              <SheetTitle className="text-lg font-display font-semibold">{title}</SheetTitle>
              {subtitle && <SheetDescription className="text-xs text-muted-foreground">{subtitle}</SheetDescription>}
            </div>
          </div>
        </SheetHeader>

        {fields.length > 0 && (
          <dl className="mt-5 grid grid-cols-2 gap-3">
            {fields.map((f, i) => (
              <div key={i} className="rounded-lg border border-border bg-background/40 p-3">
                <dt className="text-[10px] uppercase tracking-wider text-muted-foreground">{f.label}</dt>
                <dd className="mt-0.5 text-sm font-medium">{f.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {children && <div className="mt-5">{children}</div>}
        {footer && <div className="mt-6 flex items-center gap-2">{footer}</div>}
      </SheetContent>
    </Sheet>
  );
}
