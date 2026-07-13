"use client";
import { motion } from "framer-motion";
import {
  Area, AreaChart, Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis,
  RadialBar, RadialBarChart, PolarAngleAxis,
} from "recharts";
import { ArrowUpRight, GitPullRequest, CheckCircle2, AlertTriangle, Clock, TrendingUp, Activity, Users, Flame, Zap } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import Stat from "@/components/stats";
import RightPanel from "@/components/RightPanel";

const velocity = Array.from({ length: 14 }, (_, i) => ({
  d: `D${i + 1}`,
  v: 18 + Math.sin(i / 1.6) * 8 + i * 1.4,
  p: 14 + Math.cos(i / 2) * 6 + i * 1.1,
}));
const throughput = [
  { name: "Mon", pr: 12, issues: 24 },
  { name: "Tue", pr: 18, issues: 19 },
  { name: "Wed", pr: 22, issues: 28 },
  { name: "Thu", pr: 16, issues: 22 },
  { name: "Fri", pr: 28, issues: 31 },
  { name: "Sat", pr: 8, issues: 9 },
  { name: "Sun", pr: 6, issues: 7 },
];
const health = [{ name: "h", value: 86, fill: "url(#hg)" }];

export default function Dashboard() {
  return (
    <div className="flex gap-3 items-start">
      <div className="flex-1 min-w-0 border-r border-border/40 pr-5">
        <PageHeader title="Good morning, Ava" subtitle="Sprint 24 · Day 6 of 10 · 3 releases this week" />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          <Stat icon={Activity} label="Velocity" value="48 pts" delta="+12%" tone="violet" />
          <Stat icon={GitPullRequest} label="Open PRs" value="23" delta="+4" tone="electric" />
          <Stat icon={CheckCircle2} label="Cycle time" value="1.4d" delta="-18%" tone="emerald" />
          <Stat icon={Flame} label="Incidents" value="0" delta="-2" tone="amber" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="card-elev p-5 lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider">Sprint trajectory</div>
                <h3 className="font-display text-lg font-semibold">Velocity vs plan</h3>
              </div>
              <div className="flex gap-1 text-[11px]">
                {["1W","2W","1M","3M"].map((t,i)=>(
                  <button key={t} className={`px-2 py-1 rounded-md border ${i===1?"bg-surface-2 border-border text-foreground":"border-transparent text-muted-foreground hover:text-foreground"}`}>{t}</button>
                ))}
              </div>
            </div>
            <div className="h-56">
              <ResponsiveContainer>
                <AreaChart data={velocity} margin={{ left: -20, right: 0, top: 8 }}>
                  <defs>
                    <linearGradient id="g1" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="oklch(0.68 0.22 295)" stopOpacity={0.55} />
                      <stop offset="100%" stopColor="oklch(0.68 0.22 295)" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="g2" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="oklch(0.72 0.18 235)" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="oklch(0.72 0.18 235)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="d" stroke="oklch(0.6 0.02 270)" fontSize={10} tickLine={false} axisLine={false}/>
                  <YAxis stroke="oklch(0.6 0.02 270)" fontSize={10} tickLine={false} axisLine={false}/>
                  <Tooltip contentStyle={{ background: "oklch(0.22 0.026 266)", border: "1px solid oklch(1 0 0 / 0.08)", borderRadius: 10, fontSize: 12 }}/>
                  <Area type="monotone" dataKey="p" stroke="oklch(0.72 0.18 235)" fill="url(#g2)" strokeWidth={1.5} strokeDasharray="4 4"/>
                  <Area type="monotone" dataKey="v" stroke="oklch(0.68 0.22 295)" fill="url(#g1)" strokeWidth={2}/>
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card-elev p-5 flex flex-col">
            <div className="text-xs text-muted-foreground uppercase tracking-wider">Project health</div>
            <h3 className="font-display text-lg font-semibold">Atlas · API</h3>
            <div className="relative flex-1 grid place-items-center">
              <ResponsiveContainer width="100%" height={200}>
                <RadialBarChart innerRadius="78%" outerRadius="100%" data={health} startAngle={220} endAngle={-40}>
                  <defs>
                    <linearGradient id="hg" x1="0" x2="1" y1="0" y2="1">
                      <stop offset="0%" stopColor="oklch(0.68 0.22 295)"/>
                      <stop offset="100%" stopColor="oklch(0.74 0.17 158)"/>
                    </linearGradient>
                  </defs>
                  <PolarAngleAxis type="number" domain={[0,100]} tick={false}/>
                  <RadialBar dataKey="value" cornerRadius={20} background={{ fill: "oklch(1 0 0 / 0.05)" }}/>
                </RadialBarChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 grid place-items-center">
                <div className="text-center">
                  <div className="font-display text-4xl font-semibold gradient-text">86</div>
                  <div className="text-[11px] text-muted-foreground uppercase tracking-wider">Healthy</div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
              <div className="rounded-md bg-surface/60 py-1.5"><div className="text-emerald font-semibold">98%</div><div className="text-muted-foreground">Uptime</div></div>
              <div className="rounded-md bg-surface/60 py-1.5"><div className="text-electric font-semibold">1.2s</div><div className="text-muted-foreground">p95</div></div>
              <div className="rounded-md bg-surface/60 py-1.5"><div className="text-amber font-semibold">3</div><div className="text-muted-foreground">Risks</div></div>
            </div>
          </div>

          <div className="card-elev p-5 lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider">This week</div>
                <h3 className="font-display text-lg font-semibold">Throughput</h3>
              </div>
              <div className="flex items-center gap-4 text-[11px]">
                <span className="flex items-center gap-1.5"><span className="size-2 rounded bg-violet" />PRs merged</span>
                <span className="flex items-center gap-1.5"><span className="size-2 rounded bg-electric" />Issues closed</span>
              </div>
            </div>
            <div className="h-52">
              <ResponsiveContainer>
                <BarChart data={throughput} margin={{ left:-20 }}>
                  <XAxis dataKey="name" stroke="oklch(0.6 0.02 270)" fontSize={10} tickLine={false} axisLine={false}/>
                  <YAxis stroke="oklch(0.6 0.02 270)" fontSize={10} tickLine={false} axisLine={false}/>
                  <Tooltip cursor={{fill:"oklch(1 0 0 / 0.04)"}} contentStyle={{ background: "oklch(0.22 0.026 266)", border: "1px solid oklch(1 0 0 / 0.08)", borderRadius: 10, fontSize: 12 }}/>
                  <Bar dataKey="pr" fill="oklch(0.68 0.22 295)" radius={[6,6,0,0]} maxBarSize={28}/>
                  <Bar dataKey="issues" fill="oklch(0.72 0.18 235)" radius={[6,6,0,0]} maxBarSize={28}/>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card-elev p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider">Team</div>
                <h3 className="font-display text-lg font-semibold">Workload</h3>
              </div>
              <Users className="size-4 text-muted-foreground"/>
            </div>
            <ul className="space-y-3">
              {[
                {n:"Ava K.", r:"Staff Eng", l:62, c:"violet"},
                {n:"Jordan S.", r:"Sr Eng", l:140, c:"rose"},
                {n:"Maya R.", r:"Eng", l:88, c:"electric"},
                {n:"Leo T.", r:"Eng", l:74, c:"emerald"},
              ].map((p)=>(
                <li key={p.n}>
                  <div className="flex items-center gap-2 mb-1.5">
                    <div className={`size-7 rounded-full bg-gradient-to-br from-${p.c} to-electric grid place-items-center text-[10px] font-semibold text-white`}>{p.n.split(" ").map(x=>x[0]).join("")}</div>
                    <div className="text-xs"><div className="font-medium leading-tight">{p.n}</div><div className="text-muted-foreground">{p.r}</div></div>
                    <span className={`ml-auto text-[11px] font-mono ${p.l>100?"text-rose":"text-muted-foreground"}`}>{p.l}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-surface-2 overflow-hidden">
                    <motion.div initial={{width:0}} animate={{width:`${Math.min(p.l,100)}%`}} transition={{duration:0.8,ease:"easeOut"}}
                      className={`h-full rounded-full ${p.l>100?"bg-gradient-to-r from-rose to-amber":"bg-gradient-to-r from-violet to-electric"}`}/>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="card-elev p-5 lg:col-span-3 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-violet/10 via-transparent to-electric/10 pointer-events-none"/>
            <div className="relative flex items-start gap-4">
              <div className="size-10 grid place-items-center rounded-xl bg-gradient-to-br from-violet to-electric shadow-[0_10px_30px_-10px_oklch(0.68_0.22_295/0.6)]">
                <Zap className="size-5 text-white"/>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-display text-lg font-semibold">Copilot insights</h3>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-violet/15 text-violet font-medium">LIVE</span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">Based on the last 14 days of work across Atlas, Beacon, and Comet repos.</p>
                <div className="grid sm:grid-cols-3 gap-3 mt-4">
                  {[
                    { icon: TrendingUp, t:"+22% velocity", d:"Pair-reviewed PRs ship 1.6× faster. Suggest pairing Maya × Leo on Auth."},
                    { icon: AlertTriangle, t:"Risk: Sprint slip", d:"3 blockers on Auth epic. ETA shifts +2.5d unless re-scoped."},
                    { icon: Clock, t:"Cycle anomaly", d:"PR-to-merge spiked on Wednesday — CI flakes traced to flake_03."},
                  ].map((c,i)=>(
                    <div key={i} className="rounded-xl border border-border bg-background/40 p-3">
                      <c.icon className="size-4 text-violet mb-2"/>
                      <div className="text-sm font-medium">{c.t}</div>
                      <div className="text-xs text-muted-foreground mt-1 leading-relaxed">{c.d}</div>
                    </div>
                  ))}
                </div>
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