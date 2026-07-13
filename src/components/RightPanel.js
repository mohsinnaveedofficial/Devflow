import { Inbox, Sparkles } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

export default function RightPanel() {
  const activity = [
    { who: "Ava K.", what: "merged PR #284", when: "2m", color: "from-emerald to-electric" },
    { who: "Jordan S.", what: "moved 4 tasks to In Review", when: "8m", color: "from-violet to-electric" },
    { who: "AI Copilot", what: "flagged 3 risks in Sprint 24", when: "14m", color: "from-amber to-rose" },
    { who: "Maya R.", what: "commented on Auth spec", when: "22m", color: "from-electric to-violet" },
    { who: "Leo T.", what: "deployed v2.18 to prod", when: "1h", color: "from-emerald to-violet" },
  ];
  return (
    <div className="space-y-5">
      <section>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold">Live presence</h3>
          <span className="text-[10px] text-emerald flex items-center gap-1"><span className="size-1.5 rounded-full bg-emerald animate-[pulse-dot_1.6s_ease-in-out_infinite]" /> 7 online</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {["AK","JS","MR","LT","NV","SP","DG"].map((i) => (
            <div key={i} className="relative">
              <div className="size-9 rounded-full bg-gradient-to-br from-violet to-electric grid place-items-center text-[11px] font-semibold text-white">{i}</div>
              <span className="absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full bg-emerald border-2 border-background" />
            </div>
          ))}
        </div>
      </section>
 
      <section className="card-elev p-4 bg-gradient-to-br from-violet/10 via-card to-electric/10">
        <div className="flex items-center gap-2 mb-2"><Sparkles className="size-4 text-violet" /><h3 className="text-sm font-semibold">AI suggestions</h3></div>
        <ul className="space-y-2 text-xs">
          <li className="rounded-lg bg-background/40 border border-border p-2.5">
            <p className="text-foreground">Re-balance Sprint 24 — Jordan is 140% allocated.</p>
            <button onClick={()=>toast.success("Rebalance suggestion applied — 2 tasks moved")} className="mt-1.5 text-[11px] text-violet hover:underline">Apply suggestion →</button>
          </li>
          <li className="rounded-lg bg-background/40 border border-border p-2.5">
            <p className="text-foreground">Bundle PRs #281, #284 — same module surface area.</p>
            <Link href="/workspace/pulls" className="mt-1.5 text-[11px] text-violet hover:underline inline-block">Open diff →</Link>
          </li>
          <li className="rounded-lg bg-background/40 border border-border p-2.5">
            <p className="text-foreground">Draft retro for Sprint 23 with auto-themes?</p>
            <Link href="/workspace/ai" className="mt-1.5 text-[11px] text-violet hover:underline inline-block">Generate →</Link>
          </li>
        </ul>
      </section>
 
      <section>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold">Activity</h3>
          <button onClick={()=>toast("Inbox — you're all caught up")} className="text-[11px] text-muted-foreground hover:text-foreground flex items-center gap-1"><Inbox className="size-3" /> Inbox</button>
        </div>
        <ol className="relative space-y-3 before:absolute before:left-[15px] before:top-1 before:bottom-1 before:w-px before:bg-border">
          {activity.map((a, i) => (
            <li key={i} className="relative pl-9">
              <div className={`absolute left-0 top-0 size-8 rounded-full bg-gradient-to-br ${a.color} grid place-items-center text-[10px] font-semibold text-white`}>{a.who.split(" ")[0][0]}</div>
              <p className="text-xs"><span className="font-medium">{a.who}</span> <span className="text-muted-foreground">{a.what}</span></p>
              <span className="text-[10px] text-muted-foreground/70">{a.when} ago</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}