"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Filter, Plus, MoreHorizontal, MessageSquare, Paperclip, GitBranch } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";
import { DetailsSheet } from "@/components/DetailsSheet";
import PageHeader from "@/components/PageHeader";
import RightPanel from "@/components/RightPanel";

const seed = [
  { id: "backlog", title: "Backlog", tone: "bg-muted-foreground/30", cards: [
    { id:"DS-401", title:"Audit OAuth scopes for third-party integrations", tag:"Security", tagColor:"rose", assignees:["AK"], pts:5, priority:"P1" },
    { id:"DS-402", title:"Design empty states for whiteboard", tag:"Design", tagColor:"violet", assignees:["MR"], pts:3 },
    { id:"DS-403", title:"Spike: streaming SSR for docs", tag:"Research", tagColor:"electric", assignees:["LT"], pts:8 },
  ]},
  { id: "todo", title: "To do", tone: "bg-electric", cards: [
    { id:"DS-388", title:"Refactor presence service to use yjs awareness", tag:"Engineering", tagColor:"electric", assignees:["JS","LT"], pts:8, cmts:4, branch:"feat/presence-yjs", priority:"P0" },
    { id:"DS-391", title:"Inline AI suggestions on PR diff", tag:"AI", tagColor:"violet", assignees:["AK"], pts:5, cmts:2, priority:"P1" },
  ]},
  { id: "doing", title: "In progress", tone: "bg-violet", cards: [
    { id:"DS-377", title:"Sprint planning autofill with capacity hints", tag:"AI", tagColor:"violet", assignees:["MR","AK"], pts:13, cmts:7, att:2, branch:"feat/sprint-autofill", priority:"P0" },
    { id:"DS-380", title:"Kanban swimlanes by assignee", tag:"Frontend", tagColor:"electric", assignees:["JS"], pts:5, cmts:1, priority:"P2" },
    { id:"DS-384", title:"Audit log streaming dashboard", tag:"Platform", tagColor:"amber", assignees:["LT"], pts:5 },
  ]},
  { id: "review", title: "In review", tone: "bg-amber", cards: [
    { id:"DS-362", title:"Migrate webhook signer to Ed25519", tag:"Security", tagColor:"rose", assignees:["AK"], pts:8, cmts:11, att:1, branch:"sec/webhook-ed25519", priority:"P0" },
    { id:"DS-369", title:"Magic link onboarding flow", tag:"Growth", tagColor:"emerald", assignees:["MR"], pts:5, cmts:3 },
  ]},
  { id: "done", title: "Done", tone: "bg-emerald", cards: [
    { id:"DS-354", title:"Realtime cursors in document editor", tag:"Engineering", tagColor:"electric", assignees:["JS","LT"], pts:8 },
    { id:"DS-358", title:"Roadmap timeline zoom levels", tag:"Frontend", tagColor:"electric", assignees:["MR"], pts:3 },
  ]},
];

const toneMap = {
  rose: "bg-rose/15 text-rose border-rose/25",
  violet: "bg-violet/15 text-violet border-violet/25",
  electric: "bg-electric/15 text-electric border-electric/25",
  emerald: "bg-emerald/15 text-emerald border-emerald/25",
  amber: "bg-amber/15 text-amber border-amber/25",
};

let nextId = 410;

export default function Page() {
  const [cols, setCols] = useState(seed);
  const [filter, setFilter] = useState("");
  const [detail, setDetail] = useState(null);
  const [dlg, setDlg] = useState({ open:false, colId:"todo" });
  const [form, setForm] = useState({ title:"", tag:"Engineering", tagColor:"electric", pts:5, priority:"P1" });

  const openCreate = (colId) => { setDlg({ open:true, colId }); setForm({ title:"", tag:"Engineering", tagColor:"electric", pts:5, priority:"P1" }); };

  const create = () => {
    if (!form.title.trim()) { toast.error("Add a title"); return; }
    const id = `DS-${nextId++}`;
    setCols(cols.map(c => c.id===dlg.colId ? { ...c, cards: [{ id, title:form.title, tag:form.tag, tagColor:form.tagColor, assignees:["AK"], pts:form.pts, priority:form.priority }, ...c.cards] } : c));
    toast.success(`${id} created in "${cols.find(c=>c.id===dlg.colId).title}"`);
    setDlg({ open:false, colId:dlg.colId });
  };

  const move = (cardId, to) => {
    let card;
    const stripped = cols.map(c=>{
      const found = c.cards.find(x=>x.id===cardId);
      if (found) card = found;
      return { ...c, cards: c.cards.filter(x=>x.id!==cardId) };
    });
    if (!card) return;
    setCols(stripped.map(c=>c.id===to?{...c, cards:[card,...c.cards]}:c));
    toast.success(`${cardId} → ${cols.find(c=>c.id===to).title}`);
  };

  const remove = (cardId) => {
    setCols(cols.map(c=>({...c, cards: c.cards.filter(x=>x.id!==cardId)})));
    toast.success(`${cardId} deleted`);
  };

  return (
    <div className="flex gap-3 items-start">
      {/* Left — the board */}
      <div className="flex-1 min-w-0 border-r border-border/40 pr-5">
        <PageHeader title="Atlas · Sprint 24" subtitle="48 issues · 6 days remaining · Last sync 12s ago"
          action={
            <div className="flex items-center gap-2">
              <div className="relative">
                <Filter className="size-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"/>
                <input value={filter} onChange={e=>setFilter(e.target.value)} placeholder="Filter tasks…"
                  className="pl-7 pr-3 py-2 text-sm rounded-lg border border-border bg-surface/60 focus:outline-none focus:ring-1 focus:ring-violet/50"/>
              </div>
              <button onClick={()=>openCreate("todo")} className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-violet to-electric px-3 py-2 text-sm font-medium text-white"><Plus className="size-4"/>New issue</button>
            </div>
          }/>

        <div className="flex gap-3 overflow-x-auto pb-2 -mx-1 px-1">
          {cols.map((col) => {
            const cards = col.cards.filter(c => !filter || (c.title+c.tag+c.id).toLowerCase().includes(filter.toLowerCase()));
            return (
              <div key={col.id} className="w-80 shrink-0">
                <div className="flex items-center gap-2 px-1 mb-2">
                  <span className={`size-2 rounded-full ${col.tone}`} />
                  <h3 className="text-sm font-semibold">{col.title}</h3>
                  <span className="text-xs text-muted-foreground">{cards.length}</span>
                  <button onClick={()=>openCreate(col.id)} className="ml-auto text-muted-foreground hover:text-foreground"><Plus className="size-3.5"/></button>
                </div>
                <div className="space-y-2 min-h-[200px] p-1 rounded-xl">
                  <AnimatePresence>
                    {cards.map((c)=>(
                      <motion.div key={c.id} layout initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} exit={{opacity:0,scale:0.95}}
                        whileHover={{ y: -3, scale: 1.01 }} transition={{ type: "spring", stiffness: 300, damping: 22 }}
                        className="card-elev p-3 cursor-pointer group" onClick={()=>setDetail(c)}>
                        <div className="flex items-center gap-2 mb-2">
                          <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded border ${toneMap[c.tagColor]}`}>{c.tag}</span>
                          {c.priority && <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${c.priority==="P0"?"bg-rose/15 text-rose":c.priority==="P1"?"bg-amber/15 text-amber":"bg-muted text-muted-foreground"}`}>{c.priority}</span>}
                          <DropdownMenu>
                            <DropdownMenuTrigger onClick={e=>e.stopPropagation()} className="ml-auto text-muted-foreground hover:text-foreground opacity-0 group-hover:opacity-100"><MoreHorizontal className="size-3.5"/></DropdownMenuTrigger>
                            <DropdownMenuContent align="end" onClick={e=>e.stopPropagation()}>
                              {cols.filter(x=>x.id!==col.id).map(x=>(<DropdownMenuItem key={x.id} onClick={()=>move(c.id, x.id)}>Move to {x.title}</DropdownMenuItem>))}
                              <DropdownMenuItem onClick={()=>remove(c.id)} className="text-rose">Delete</DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                        <p className="text-sm leading-snug">{c.title}</p>
                        {c.branch && (<div className="mt-2 flex items-center gap-1 text-[11px] text-muted-foreground font-mono"><GitBranch className="size-3"/> {c.branch}</div>)}
                        <div className="mt-3 flex items-center gap-3 text-[11px] text-muted-foreground">
                          <span className="font-mono">{c.id}</span>
                          {c.cmts != null && <span className="inline-flex items-center gap-1"><MessageSquare className="size-3"/>{c.cmts}</span>}
                          {c.att != null && <span className="inline-flex items-center gap-1"><Paperclip className="size-3"/>{c.att}</span>}
                          <span className="ml-auto font-medium text-foreground">{c.pts}pt</span>
                          <div className="flex -space-x-1.5">
                            {c.assignees.map((a,i)=>(<div key={i} className="size-5 rounded-full bg-gradient-to-br from-violet to-electric border border-card grid place-items-center text-[9px] font-semibold text-white">{a}</div>))}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  {cards.length===0 && <div className="text-center text-[11px] text-muted-foreground py-6">No tasks</div>}
                </div>
              </div>
            );
          })}
        </div>

        <Dialog open={dlg.open} onOpenChange={(o)=>setDlg(d=>({...d, open:o}))}>
          <DialogContent className="bg-card border-border">
            <DialogHeader><DialogTitle>New issue in "{cols.find(c=>c.id===dlg.colId)?.title}"</DialogTitle></DialogHeader>
            <div className="space-y-3">
              <div><Label className="text-xs">Title</Label>
                <Input autoFocus value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="Short description of the task" className="mt-1"/></div>
              <div className="grid grid-cols-3 gap-2">
                <div><Label className="text-xs">Tag</Label>
                  <Select value={form.tagColor} onValueChange={v=>{const t={electric:"Engineering",violet:"AI",emerald:"Growth",amber:"Platform",rose:"Security"}[v]||"Engineering"; setForm({...form,tagColor:v,tag:t});}}>
                    <SelectTrigger className="mt-1"><SelectValue/></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="electric">Engineering</SelectItem>
                      <SelectItem value="violet">AI</SelectItem>
                      <SelectItem value="emerald">Growth</SelectItem>
                      <SelectItem value="amber">Platform</SelectItem>
                      <SelectItem value="rose">Security</SelectItem>
                    </SelectContent>
                  </Select></div>
                <div><Label className="text-xs">Priority</Label>
                  <Select value={form.priority} onValueChange={v=>setForm({...form,priority:v})}>
                    <SelectTrigger className="mt-1"><SelectValue/></SelectTrigger>
                    <SelectContent><SelectItem value="P0">P0</SelectItem><SelectItem value="P1">P1</SelectItem><SelectItem value="P2">P2</SelectItem></SelectContent>
                  </Select></div>
                <div><Label className="text-xs">Points</Label>
                  <Input type="number" min={1} max={21} value={form.pts} onChange={e=>setForm({...form,pts:Number(e.target.value)||1})} className="mt-1"/></div>
              </div>
            </div>
            <DialogFooter>
              <button onClick={()=>setDlg(d=>({...d,open:false}))} className="px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground">Cancel</button>
              <button onClick={create} className="px-3 py-2 rounded-lg bg-gradient-to-r from-violet to-electric text-sm font-medium text-white">Create issue</button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <DetailsSheet
          open={!!detail}
          onOpenChange={(o)=>!o && setDetail(null)}
          title={detail?.title ?? ""}
          subtitle={detail ? `${detail.id} · ${detail.tag}` : undefined}
          fields={detail ? [
            { label:"ID", value: detail.id },
            { label:"Tag", value: detail.tag },
            { label:"Priority", value: detail.priority ?? "—" },
            { label:"Points", value: detail.pts },
            { label:"Assignees", value: detail.assignees.join(", ") },
            { label:"Branch", value: detail.branch ?? "—" },
            { label:"Comments", value: detail.cmts ?? 0 },
            { label:"Attachments", value: detail.att ?? 0 },
          ] : []}
          footer={detail && (
            <>
              <button onClick={()=>{remove(detail.id); setDetail(null);}} className="px-3 py-2 rounded-lg text-xs bg-rose/15 text-rose hover:bg-rose/25">Delete</button>
              <button onClick={()=>toast.success(`Copied ${detail.id}`)} className="px-3 py-2 rounded-lg text-xs border border-border hover:bg-surface-2">Copy link</button>
              <button onClick={()=>setDetail(null)} className="ml-auto px-3 py-2 rounded-lg text-xs bg-gradient-to-r from-violet to-electric text-white">Close</button>
            </>
          )}
        />
      </div>

      {/* Right — pinned, scrolls on its own */}
      <aside className="hidden xl:block w-80 shrink-0 self-start sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto pl-1">
        <RightPanel />
      </aside>
    </div>
  );
}