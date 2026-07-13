"use client";
import { useState } from "react";
import { GitBranch, Star, GitFork, Eye, Circle, Plus, Search } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { DetailsSheet } from "@/components/DetailsSheet";
import PageHeader from "@/components/PageHeader";

const seed = [
  { n: "atlas/api", d: "Multi-tenant API gateway", l: "TypeScript", c: "#3178c6", s: 1284, f: 64, w: 12, b: 24, lc: "12m", starred:true },
  { n: "atlas/web", d: "Web client", l: "TypeScript", c: "#3178c6", s: 842, f: 22, w: 8, b: 18, lc: "1h" },
  { n: "atlas/docs", d: "Real-time collaborative docs", l: "Rust", c: "#dea584", s: 412, f: 8, w: 3, b: 6, lc: "3h" },
  { n: "atlas/infra", d: "Terraform & CI/CD", l: "HCL", c: "#5c4ee5", s: 96, f: 4, w: 2, b: 4, lc: "yesterday" },
];

export default function Page() {
  const [repos, setRepos] = useState(seed);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [detail, setDetail] = useState(null);
  const [form, setForm] = useState({ name:"", desc:"" });

  const toggleStar = (n) => setRepos(repos.map(r=>r.n===n?{...r, starred:!r.starred, s: r.starred? r.s-1 : r.s+1}:r));
  const filtered = repos.filter(r=>!q||r.n.includes(q.toLowerCase())||r.d.toLowerCase().includes(q.toLowerCase()));
  const create = () => {
    if (!form.name.trim()) { toast.error("Repo name required"); return; }
    setRepos([{ n:`acme/${form.name.trim()}`, d: form.desc||"—", l:"TypeScript", c:"#3178c6", s:0, f:0, w:0, b:1, lc:"just now" }, ...repos]);
    toast.success("Repository created");
    setForm({ name:"", desc:"" }); setOpen(false);
  };

  return (
    <div>
      <PageHeader title="Repositories" subtitle={`${repos.length} active · main branch protected · CI healthy`}
        action={<button onClick={()=>setOpen(true)} className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-violet to-electric px-3 py-2 text-sm font-medium text-white"><Plus className="size-4"/>New repo</button>}/>

      <div className="relative mb-3 max-w-md">
        <Search className="size-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"/>
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search repositories…" className="w-full rounded-lg bg-surface-2/60 border border-border pl-8 pr-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-violet/50"/>
      </div>

      <div className="space-y-3">
        {filtered.map(r=>(
          <div key={r.n} onClick={()=>setDetail(r)} className="card-elev p-5 hover:border-violet/30 transition-colors cursor-pointer">
            <div className="flex items-start gap-4">
              <div className="size-10 grid place-items-center rounded-lg bg-gradient-to-br from-violet/20 to-electric/20 border border-border"><GitBranch className="size-4 text-violet"/></div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-display text-lg font-semibold font-mono">{r.n}</h3>
                  <span className="text-[10px] px-1.5 py-0.5 rounded border border-border text-muted-foreground">private</span>
                </div>
                <p className="text-sm text-muted-foreground mt-0.5">{r.d}</p>
                <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5"><Circle className="size-2.5 fill-current" style={{color:r.c}}/>{r.l}</span>
                  <button onClick={e=>{e.stopPropagation();toggleStar(r.n);}} className="flex items-center gap-1 hover:text-foreground"><Star className={`size-3 ${r.starred?"text-amber fill-amber":""}`}/>{r.s}</button>
                  <span className="flex items-center gap-1"><GitFork className="size-3"/>{r.f}</span>
                  <span className="flex items-center gap-1"><Eye className="size-3"/>{r.w}</span>
                  <span className="font-mono">{r.b} branches</span>
                  <span>Updated {r.lc}</span>
                </div>
              </div>
              <div className="hidden md:block">
                <div className="flex gap-0.5 items-end h-10">
                  {Array.from({length:24}).map((_,i)=>(<div key={i} className="w-1 rounded-sm bg-gradient-to-t from-violet/30 to-electric" style={{height:`${20+((i*37)%70)}%`}}/>))}
                </div>
                <div className="text-[10px] text-muted-foreground mt-1 text-right">commits · 24w</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="bg-card border-border">
          <DialogHeader><DialogTitle>New repository</DialogTitle></DialogHeader>
          <div className="space-y-3">
            <div><Label className="text-xs">Name</Label><Input autoFocus value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="e.g. billing-service" className="mt-1"/></div>
            <div><Label className="text-xs">Description</Label><Input value={form.desc} onChange={e=>setForm({...form,desc:e.target.value})} placeholder="Optional" className="mt-1"/></div>
          </div>
          <DialogFooter>
            <button onClick={()=>setOpen(false)} className="px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground">Cancel</button>
            <button onClick={create} className="px-3 py-2 rounded-lg bg-gradient-to-r from-violet to-electric text-sm font-medium text-white">Create repo</button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <DetailsSheet
        open={!!detail}
        onOpenChange={(o)=>!o && setDetail(null)}
        title={detail?.n ?? ""}
        subtitle={detail?.d}
        icon={<GitBranch className="size-5"/>}
        fields={detail ? [
          { label:"Language", value: detail.l },
          { label:"Stars", value: detail.s },
          { label:"Forks", value: detail.f },
          { label:"Watchers", value: detail.w },
          { label:"Branches", value: detail.b },
          { label:"Last commit", value: detail.lc },
        ] : []}
        footer={detail && (
          <>
            <button onClick={()=>{toggleStar(detail.n); setDetail({...detail, starred:!detail.starred, s: detail.starred?detail.s-1:detail.s+1});}} className="px-3 py-2 rounded-lg text-xs border border-border hover:bg-surface-2">{detail.starred?"Unstar":"Star"}</button>
            <button onClick={()=>toast.success(`Cloned ${detail.n}`)} className="px-3 py-2 rounded-lg text-xs border border-border hover:bg-surface-2">Clone</button>
            <button onClick={()=>setDetail(null)} className="ml-auto px-3 py-2 rounded-lg text-xs bg-gradient-to-r from-violet to-electric text-white">Close</button>
          </>
        )}
      />
    </div>
  );
}