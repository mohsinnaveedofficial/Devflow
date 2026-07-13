"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Star, GitBranch, Users, MoreHorizontal, Plus, Search } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";
import { DetailsSheet } from "@/components/DetailsSheet";
import PageHeader from "@/components/PageHeader";
import RightPanel from "@/components/RightPanel";

const seed = [
  { name: "Atlas API", desc: "Core platform · multi-tenant gateway", color: "from-violet to-electric", progress: 78, members: 8, sprint: "S24", health: "healthy", icon: "🛰️", starred:true },
  { name: "Beacon Web", desc: "Marketing & docs site", color: "from-emerald to-electric", progress: 42, members: 4, sprint: "S24", health: "healthy", icon: "🌅" },
  { name: "Comet Mobile", desc: "iOS & Android clients", color: "from-amber to-rose", progress: 64, members: 6, sprint: "S24", health: "at-risk", icon: "☄️" },
  { name: "Nebula AI", desc: "Copilot orchestration", color: "from-violet to-rose", progress: 31, members: 5, sprint: "S24", health: "healthy", icon: "✨" },
  { name: "Orbit Infra", desc: "Build, deploy, observability", color: "from-electric to-violet", progress: 88, members: 3, sprint: "S24", health: "healthy", icon: "🛸" },
  { name: "Pulse Billing", desc: "Stripe + usage metering", color: "from-emerald to-amber", progress: 55, members: 4, sprint: "S24", health: "healthy", icon: "💳" },
];

export default function Projects() {
  const [projects, setProjects] = useState(seed);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [detail, setDetail] = useState(null);
  const [form, setForm] = useState({ name:"", desc:"", icon:"✨" });
  const filtered = projects.filter(p=>!q||p.name.toLowerCase().includes(q.toLowerCase())||p.desc.toLowerCase().includes(q.toLowerCase()));

  const toggleStar = (n) => setProjects(projects.map(p=>p.name===n?{...p, starred:!p.starred}:p));
  const archive = (n) => { setProjects(projects.filter(p=>p.name!==n)); toast.success(`Archived ${n}`); };

  const create = () => {
    if (!form.name.trim()) { toast.error("Project name required"); return; }
    setProjects([{ name:form.name, desc:form.desc||"—", color:"from-violet to-electric", progress:0, members:1, sprint:"S24", health:"healthy", icon:form.icon }, ...projects]);
    toast.success("Project created"); setForm({ name:"", desc:"", icon:"✨" }); setOpen(false);
  };

  return (
    <div className="flex gap-3 items-start">
      <div className="flex-1 min-w-0 border-r border-border/40 pr-5">
        <PageHeader title="Projects" subtitle={`${projects.length} active · 2 in planning · 1 archived`}
          action={<button onClick={()=>setOpen(true)} className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-violet to-electric px-3 py-2 text-sm font-medium text-white"><Plus className="size-4"/>New project</button>}/>

        <div className="relative mb-4 max-w-md">
          <Search className="size-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"/>
          <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search projects…" className="w-full rounded-lg bg-surface-2/60 border border-border pl-8 pr-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-violet/50"/>
        </div>

        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3">
          {filtered.map((p,i)=>(
            <motion.div key={p.name} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{delay:i*0.04}} whileHover={{y:-4}}
              onClick={()=>setDetail(p)}
              className="card-elev p-5 group relative overflow-hidden cursor-pointer">
              <div className={`absolute -top-12 -right-12 size-40 rounded-full bg-gradient-to-br ${p.color} opacity-10 blur-2xl group-hover:opacity-20 transition`}/>
              <div className="flex items-start gap-3 relative">
                <div className={`size-11 rounded-xl bg-gradient-to-br ${p.color} grid place-items-center text-xl shadow-[0_10px_24px_-10px_oklch(0.68_0.22_295/0.5)]`}>{p.icon}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-display text-lg font-semibold truncate">{p.name}</h3>
                    <span className={`text-[10px] px-1.5 text-nowrap py-0.5 rounded ${p.health==="healthy"?"bg-emerald/15 text-emerald":"bg-amber/15 text-amber"}`}>{p.health}</span>
                  </div>
                  <p className="text-xs text-muted-foreground truncate">{p.desc}</p>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger onClick={e=>e.stopPropagation()} className="text-muted-foreground hover:text-foreground"><MoreHorizontal className="size-4"/></DropdownMenuTrigger>
                  <DropdownMenuContent align="end" onClick={e=>e.stopPropagation()}>
                    <DropdownMenuItem onClick={()=>setDetail(p)}>Open</DropdownMenuItem>
                    <DropdownMenuItem onClick={()=>toggleStar(p.name)}>{p.starred?"Unstar":"Star"}</DropdownMenuItem>
                    <DropdownMenuItem onClick={()=>archive(p.name)} className="text-rose">Archive</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <div className="mt-5 relative">
                <div className="flex items-center justify-between text-[11px] mb-1.5">
                  <span className="text-muted-foreground">{p.sprint} progress</span>
                  <span className="font-mono">{p.progress}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-surface-2 overflow-hidden">
                  <motion.div initial={{width:0}} animate={{width:`${p.progress}%`}} transition={{duration:0.9,delay:i*0.05}} className={`h-full bg-gradient-to-r ${p.color}`}/>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-3 text-xs text-muted-foreground relative">
                <span className="flex items-center gap-1"><Users className="size-3"/>{p.members}</span>
                <span className="flex items-center gap-1"><GitBranch className="size-3"/>main</span>
                <button onClick={e=>{e.stopPropagation();toggleStar(p.name);}} className={`ml-auto inline-flex items-center gap-1 hover:text-foreground ${p.starred?"text-amber":""}`}><Star className={`size-3 ${p.starred?"fill-amber":""}`}/>{p.starred?"Starred":"Star"}</button>
              </div>
            </motion.div>
          ))}
        </div>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="bg-card border-border">
            <DialogHeader><DialogTitle>New project</DialogTitle></DialogHeader>
            <div className="space-y-3">
              <div><Label className="text-xs">Name</Label><Input autoFocus value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="e.g. Payments v3" className="mt-1"/></div>
              <div><Label className="text-xs">Description</Label><Input value={form.desc} onChange={e=>setForm({...form,desc:e.target.value})} placeholder="What is it?" className="mt-1"/></div>
              <div><Label className="text-xs">Icon (emoji)</Label><Input maxLength={4} value={form.icon} onChange={e=>setForm({...form,icon:e.target.value})} className="mt-1 w-24"/></div>
            </div>
            <DialogFooter>
              <button onClick={()=>setOpen(false)} className="px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground">Cancel</button>
              <button onClick={create} className="px-3 py-2 rounded-lg bg-gradient-to-r from-violet to-electric text-sm font-medium text-white">Create project</button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <DetailsSheet
          open={!!detail}
          onOpenChange={(o)=>!o && setDetail(null)}
          title={detail?.name ?? ""}
          subtitle={detail?.desc}
          icon={detail?.icon}
          fields={detail ? [
            { label:"Health", value: <span className={detail.health==="healthy"?"text-emerald":"text-amber"}>{detail.health}</span> },
            { label:"Sprint", value: detail.sprint },
            { label:"Progress", value: `${detail.progress}%` },
            { label:"Members", value: detail.members },
            { label:"Default branch", value: "main" },
            { label:"Starred", value: detail.starred ? "Yes" : "No" },
          ] : []}
          footer={detail && (
            <>
              <button onClick={()=>{toggleStar(detail.name); setDetail({...detail, starred:!detail.starred});}} className="px-3 py-2 rounded-lg text-xs border border-border hover:bg-surface-2">{detail.starred?"Unstar":"Star"}</button>
              <button onClick={()=>{archive(detail.name); setDetail(null);}} className="px-3 py-2 rounded-lg text-xs bg-rose/15 text-rose hover:bg-rose/25">Archive</button>
              <button onClick={()=>setDetail(null)} className="ml-auto px-3 py-2 rounded-lg text-xs bg-gradient-to-r from-violet to-electric text-white">Close</button>
            </>
          )}
        />
      </div>

      <aside className="hidden xl:block w-80 shrink-0 self-start sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto pl-1">
        <RightPanel />
      </aside>
    </div>
  );
}