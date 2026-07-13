"use client";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Flag, Calendar, Target, Zap, Plus, CheckCheck } from "lucide-react";
import { toast } from "sonner";
import QuickCreateDialog from "@/components/QuickCreateDialog";
import PageHeader from "@/components/PageHeader";

const burn = Array.from({length:10},(_,i)=>({d:`D${i+1}`, ideal: 80-i*8, actual: 80 - i*6 - (i>5?(i-5)*2:0)}));

export default function Sprints() {
  return (
    <div>
      <PageHeader title="Sprint 24 · Atlas" subtitle="Sep 23 – Oct 4 · 48 points committed · 6 days remaining"
        action={
          <div className="flex items-center gap-2">
            <button onClick={()=>toast.success("Sprint 24 closed · retro scheduled")} className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-sm hover:bg-surface-2"><CheckCheck className="size-4"/>Close sprint</button>
            <QuickCreateDialog trigger={
              <button className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-violet to-electric px-3 py-2 text-sm font-medium text-white"><Plus className="size-4"/>Add issue</button>
            }/>
          </div>
        }/>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        {[
          {i:Target,l:"Committed",v:"48 pts"},
          {i:Zap,l:"Completed",v:"31 pts"},
          {i:Flag,l:"At risk",v:"3 issues"},
          {i:Calendar,l:"Days left",v:"6"},
        ].map(s=>(
          <div key={s.l} className="card-elev p-4 flex items-center gap-3">
            <div className="size-10 grid place-items-center rounded-lg bg-gradient-to-br from-violet/20 to-electric/20 border border-border"><s.i className="size-4 text-violet"/></div>
            <div>
              <div className="text-[11px] uppercase tracking-wider text-muted-foreground">{s.l}</div>
              <div className="font-display text-lg font-semibold">{s.v}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="card-elev p-5 lg:col-span-2">
          <h3 className="font-display text-lg font-semibold mb-2">Burndown</h3>
          <div className="h-64">
            <ResponsiveContainer>
              <AreaChart data={burn} margin={{left:-20}}>
                <defs>
                  <linearGradient id="bd" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.68 0.22 295)" stopOpacity={0.5}/>
                    <stop offset="100%" stopColor="oklch(0.68 0.22 295)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="d" stroke="oklch(0.6 0.02 270)" fontSize={10} axisLine={false} tickLine={false}/>
                <YAxis stroke="oklch(0.6 0.02 270)" fontSize={10} axisLine={false} tickLine={false}/>
                <Tooltip contentStyle={{background:"oklch(0.22 0.026 266)",border:"1px solid oklch(1 0 0 / 0.08)",borderRadius:10,fontSize:12}}/>
                <Area dataKey="ideal" stroke="oklch(0.72 0.18 235)" strokeDasharray="4 4" strokeWidth={1.5} fill="transparent"/>
                <Area dataKey="actual" stroke="oklch(0.68 0.22 295)" fill="url(#bd)" strokeWidth={2}/>
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card-elev p-5">
          <h3 className="font-display text-lg font-semibold mb-3">Capacity</h3>
          <div className="space-y-3">
            {[
              {n:"Ava K.", cap:8, used:5},
              {n:"Jordan S.", cap:8, used:11},
              {n:"Maya R.", cap:6, used:5},
              {n:"Leo T.", cap:8, used:6},
            ].map(p=>{
              const pct = Math.round((p.used/p.cap)*100);
              return (
                <div key={p.n}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-medium">{p.n}</span>
                    <span className={`font-mono ${pct>100?"text-rose":"text-muted-foreground"}`}>{p.used}/{p.cap} pts</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-surface-2 overflow-hidden">
                    <div className={`h-full ${pct>100?"bg-gradient-to-r from-rose to-amber":"bg-gradient-to-r from-violet to-electric"}`} style={{width:`${Math.min(pct,100)}%`}}/>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}