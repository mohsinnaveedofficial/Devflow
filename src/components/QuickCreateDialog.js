"use client";
import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  Sparkles, Plus, CheckSquare, FolderKanban, FileText, Zap,
  GitPullRequest, Calendar, PenTool, MessageSquare,
} from "lucide-react";
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle,
} from "./ui/dialog";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";

const kinds = [
  { id: "task", label: "Task", icon: CheckSquare, href: "/kanban" },
  { id: "project", label: "Project", icon: FolderKanban, href: "/projects" },
  { id: "doc", label: "Doc", icon: FileText, href: "/docs" },
  { id: "sprint", label: "Sprint", icon: Zap, href: "/sprints" },
  { id: "pr", label: "Pull Request", icon: GitPullRequest, href: "/pulls" },
  { id: "event", label: "Event", icon: Calendar, href: "/calendar" },
  { id: "board", label: "Whiteboard", icon: PenTool, href: "/whiteboard" },
  { id: "chat", label: "Message", icon: MessageSquare, href: "/chat" },
];

export function QuickCreateDialog({ trigger }) {
  const [open, setOpen] = useState(false);
  const [kind, setKind] = useState(kinds[0].id);
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");

  const active = kinds.find((k) => k.id === kind) ?? kinds[0];

  const submit = () => {
    if (!title.trim()) {
      toast.error("Give it a title first");
      return;
    }
    toast.success(`${active.label} "${title.trim()}" created`);
    setTitle("");
    setNotes("");
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <span onClick={() => setOpen(true)} className="contents">{trigger}</span>
      <DialogContent className="bg-card border-border sm:min-w-xl ">
        <DialogHeader className={"mx-4 my-2"}>
          <DialogTitle className="flex items-center gap-2"><Sparkles className="size-4 text-violet" />Quick create</DialogTitle>
          <DialogDescription>Jump straight into creating anything across your workspace.</DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-3 sm:grid-cols-4 gap-1.5 mx-4">
          {kinds.map((k) => {
            const I = k.icon;
            const on = kind === k.id;
            return (
              <button key={k.id} onClick={() => setKind(k.id)}
                className={`flex flex-col items-center gap-1.5 p-2.5 rounded-lg border text-[11px] transition-colors ${on ? "border-violet/50 bg-violet/10 text-foreground" : "border-border text-muted-foreground hover:text-foreground hover:bg-surface-2"}`}>
                <I className="size-4" />{k.label}
              </button>
            );
          })}
        </div>

        <div className="space-y-2 mt-2 mx-4">
          <div>
            <Label className="text-xs">Title</Label>
            <Input autoFocus value={title} onChange={(e) => setTitle(e.target.value)}
              placeholder={`Name your ${active.label.toLowerCase()}…`} className="mt-1" />
          </div>
          <div>
            <Label className="text-xs">Notes (optional)</Label>
            <Textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3}
              placeholder="Add a short description…" className="mt-1" />
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Link href={active.href} onClick={() => setOpen(false)}
            className="px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground">
            Open {active.label} →
          </Link>
          <button onClick={submit}
            className="px-3 py-2 rounded-lg bg-gradient-to-r from-violet to-electric text-sm font-medium text-white inline-flex items-center gap-1.5">
            <Plus className="size-4" />Create
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default QuickCreateDialog;