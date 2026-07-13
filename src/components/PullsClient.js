"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { GitPullRequest, GitMerge, Check, X, Sparkles, ShieldAlert, Gauge, Bug } from "lucide-react";
import { toast } from "sonner";
import PageHeader from "@/components/PageHeader";
import RightPanel from "@/components/RightPanel";

const tones = {
  open: "bg-emerald/15 text-emerald",
  draft: "bg-muted text-muted-foreground",
  merged: "bg-violet/15 text-violet",
  closed: "bg-rose/15 text-rose",
};
const ck = { passing: "bg-emerald", running: "bg-amber animate-pulse", failing: "bg-rose" };

export default function PullsClient({ initialPulls }) {
  const [prs, setPrs] = useState(initialPulls);
  const [tab, setTab] = useState("open");
  const [selectedId, setSelectedId] = useState(initialPulls[0]?.id ?? null);

  const counts = {
    open: prs.filter(p => p.status === "open").length,
    merged: prs.filter(p => p.status === "merged").length,
    draft: prs.filter(p => p.status === "draft").length,
  };
  const visible = prs.filter(p => p.status === tab);
  const selected = prs.find(p => p.id === selectedId) || prs[0];

  const merge = (id) => { setPrs(prs.map(p => p.id === id ? { ...p, status: "merged" } : p)); toast.success(`PR #${id} merged`); };
  const close = (id) => { setPrs(prs.map(p => p.id === id ? { ...p, status: "closed" } : p)); toast.success(`PR #${id} closed`); };

  return (
    <div className="flex gap-3 items-start">
      {/* Left — PR list + AI review */}
      <div className="flex-1 min-w-0 border-r border-border/40 pr-5">
        <PageHeader
          title="Pull Requests"
          subtitle={`${counts.open} open · ${counts.draft} draft · AI Copilot reviewing ${prs.filter(p => p.ai === "review").length}`}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="card-elev p-0 lg:col-span-2 overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-border text-xs text-muted-foreground">
              {["open", "merged", "draft"].map(t => (
                <button key={t} onClick={() => setTab(t)} className={`px-2 py-1 rounded capitalize ${tab === t ? "bg-surface-2 text-foreground" : "hover:bg-surface"}`}>{t} · {counts[t]}</button>
              ))}
              <span className="ml-auto font-mono text-[11px]">main ← *</span>
            </div>
            <ul className="divide-y divide-border">
              {visible.map((p, i) => (
                <motion.li key={p.id} initial={{ opacity: 0, x: -4 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}
                  onClick={() => setSelectedId(p.id)}
                  className={`px-4 py-3 hover:bg-surface/40 transition-colors group cursor-pointer ${selectedId === p.id ? "bg-surface/50" : ""}`}>
                  <div className="flex items-start gap-3">
                    <div className={`size-8 rounded-lg grid place-items-center mt-0.5 ${p.status === "merged" ? "bg-violet/15 text-violet" : "bg-emerald/15 text-emerald"}`}>
                      {p.status === "merged" ? <GitMerge className="size-4" /> : <GitPullRequest className="size-4" />}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-medium truncate">{p.title}</span>
                        <span className={`text-[10px] px-1.5 py-0.5 rounded uppercase font-semibold tracking-wider ${tones[p.status]}`}>{p.status}</span>
                      </div>
                      <div className="text-xs text-muted-foreground mt-1 flex items-center gap-2 flex-wrap font-mono">
                        <span>#{p.id}</span><span>·</span><span>{p.repo}</span><span>·</span>
                        <span className="text-emerald">+{p.add}</span><span className="text-rose">−{p.del}</span>
                        <span className="inline-flex items-center gap-1"><span className={`size-1.5 rounded-full ${ck[p.checks]}`} />{p.checks}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="hidden sm:flex -space-x-1.5">
                        {[p.author, "AK", "JS"].slice(0, p.reviews + 1).map((a, j) => (
                          <div key={j} className="size-6 rounded-full bg-gradient-to-br from-violet to-electric border border-card grid place-items-center text-[9px] font-semibold text-white">{a}</div>
                        ))}
                      </div>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded inline-flex items-center gap-1 ${p.ai === "approve" ? "bg-emerald/15 text-emerald" : p.ai === "block" ? "bg-rose/15 text-rose" : "bg-violet/15 text-violet"}`}>
                        <Sparkles className="size-3" />AI {p.ai}
                      </span>
                      {p.status === "open" && (
                        <>
                          <button onClick={e => { e.stopPropagation(); merge(p.id); }} className="opacity-0 group-hover:opacity-100 text-[10px] px-2 py-1 rounded bg-violet/15 text-violet hover:bg-violet/25">Merge</button>
                          <button onClick={e => { e.stopPropagation(); close(p.id); }} className="opacity-0 group-hover:opacity-100 text-[10px] px-2 py-1 rounded text-muted-foreground hover:text-rose">Close</button>
                        </>
                      )}
                    </div>
                  </div>
                </motion.li>
              ))}
              {visible.length === 0 && <li className="p-10 text-center text-sm text-muted-foreground">No {tab} PRs.</li>}
            </ul>
          </div>

          <div className="card-elev p-5 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-violet/10 via-transparent to-electric/10 pointer-events-none" />
            <div className="relative">
              <div className="flex items-center gap-2 mb-1">
                <div className="size-8 grid place-items-center rounded-lg bg-gradient-to-br from-violet to-electric"><Sparkles className="size-4 text-white" /></div>
                <div>
                  <div className="font-display font-semibold">AI Code Review</div>
                  <div className="text-[11px] text-muted-foreground font-mono">PR #{selected?.id} · {selected?.repo}</div>
                </div>
              </div>
              <div className="mt-4 rounded-lg border border-border bg-background/40 p-3">
                <div className="flex items-center gap-2 text-xs"><ShieldAlert className="size-3.5 text-rose" /><span className="font-medium text-rose">Critical</span><span className="text-muted-foreground">·</span><span>Timing-safe compare</span></div>
                <pre className="mt-2 text-[11px] font-mono leading-relaxed bg-background/60 rounded p-2 overflow-x-auto">
{`- if (sig === expected) {
+ if (timingSafeEqual(sig, expected)) {`}
                </pre>
              </div>
              <div className="mt-2 rounded-lg border border-border bg-background/40 p-3">
                <div className="flex items-center gap-2 text-xs"><Gauge className="size-3.5 text-amber" /><span className="font-medium text-amber">Perf</span><span className="text-muted-foreground">·</span><span>N+1 in token lookup</span></div>
                <p className="text-[11px] text-muted-foreground mt-1">Batch with `IN ($1::uuid[])` or DataLoader. Saves ~180ms p95.</p>
              </div>
              <div className="mt-2 rounded-lg border border-border bg-background/40 p-3">
                <div className="flex items-center gap-2 text-xs"><Bug className="size-3.5 text-electric" /><span className="font-medium text-electric">Smell</span><span className="text-muted-foreground">·</span><span>Cyclomatic 14</span></div>
                <p className="text-[11px] text-muted-foreground mt-1">Extract `verifySession()` to reduce branching in `handleAuth`.</p>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2">
                {[
                  { l: "Risk", v: selected?.ai === "block" ? "High" : "Med", c: selected?.ai === "block" ? "text-rose" : "text-amber" },
                  { l: "Coverage", v: "+4%", c: "text-emerald" },
                  { l: "Complexity", v: "14", c: "text-amber" },
                ].map((m) => (
                  <div key={m.l} className="rounded-lg border border-border bg-background/40 p-2 text-center">
                    <div className={`text-sm font-semibold ${m.c}`}>{m.v}</div>
                    <div className="text-[10px] text-muted-foreground uppercase tracking-wider">{m.l}</div>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex gap-2">
                <button onClick={() => toast.success(`Applied 3 AI fixes to PR #${selected?.id}`)} className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-violet to-electric px-3 py-2 text-xs font-medium text-white"><Check className="size-3.5" />Apply all</button>
                <button onClick={() => toast("Dismissed AI suggestions")} className="inline-flex items-center justify-center rounded-lg border border-border bg-surface/60 px-3 py-2 text-xs"><X className="size-3.5" /></button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <aside className="hidden xl:block w-80 shrink-0 self-start sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto pl-1">
        <RightPanel />
      </aside>
    </div>
  );
}