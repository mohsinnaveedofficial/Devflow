import { Plus } from "lucide-react";
import QuickCreateDialog from "./QuickCreateDialog";

export default function PageHeader({ title, subtitle, action }) {
  return (
    <div className="flex items-end justify-between gap-4 mb-6">
      <div className="min-w-0">
        <h1 className="font-display text-2xl md:text-3xl font-semibold tracking-tight truncate">{title}</h1>
        {subtitle && <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>}
      </div>
      {action ?? (
        <QuickCreateDialog trigger={
          <button className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-violet to-electric px-3 py-2 text-sm font-medium text-white shadow-[0_10px_30px_-10px_oklch(0.68_0.22_295/0.7)] hover:opacity-95">
            <Plus className="size-4" /> New
          </button>
        }/>
      )}
    </div>
  );
}
