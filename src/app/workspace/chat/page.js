"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { Hash, Lock, Plus, Smile, Paperclip, Send, AtSign, Search, Pin, Bell } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const initialChannels = [
  { name: "general", unread: 0 },
  { name: "sprint-24", unread: 12 },
  { name: "incidents", unread: 3 },
  { name: "design-crit", unread: 0 },
  { name: "engineering-private", unread: 1, private: true },
];

const dms = [
  { name: "Jordan Salim", initials: "JS", status: "online" },
  { name: "Maya Rivera", initials: "MR", status: "online" },
  { name: "Leo Tanaka", initials: "LT", status: "away" },
  { name: "Copilot", initials: "AI", status: "online", ai: true },
];

const seedMessages = {
  "sprint-24": [
    { who: "Jordan Salim", initials: "JS", time: "10:14", text: "I pushed the awareness debounce. PR up in 5.", reactions: [{ e: "🚀", n: 3 }] },
    { who: "Ava Kim", initials: "AK", time: "10:16", text: "Nice. Did the cursor jitter on Firefox repro?" },
    { who: "Jordan Salim", initials: "JS", time: "10:17", text: "Yeah — it was 60Hz vs 120Hz screens. Throttling to RAF now.", thread: 4 },
    { who: "Copilot", initials: "AI", time: "10:21", text: "I scanned the diff. Looks safe. Suggested rename: `broadcastAwareness → emitPresence`. Want me to open a refactor PR?", ai: true },
    { who: "Maya Rivera", initials: "MR", time: "10:24", text: "Magic link onboarding live in staging 🎉 — testing the welcome empty state now." },
  ],
  "general": [{ who: "Ava Kim", initials: "AK", time: "09:00", text: "Morning all — sprint review at 4pm today." }],
  "incidents": [{ who: "System", initials: "SY", time: "08:12", text: "[RESOLVED] api-gateway p95 spike after v2.18.3 rollout." }],
  "design-crit": [{ who: "Diego Garza", initials: "DG", time: "11:02", text: "Sharing the new empty state variants — feedback welcome." }],
  "engineering-private": [{ who: "Ava Kim", initials: "AK", time: "09:30", text: "Compensation review notes below." }],
};

const now = () => { const d = new Date(); return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`; };

export default function ChatPage() {
  const [channels, setChannels] = useState(initialChannels);
  const [active, setActive] = useState("sprint-24");
  const [messages, setMessages] = useState(seedMessages);
  const [text, setText] = useState("");
  const [channelSearch, setChannelSearch] = useState("");
  const [newOpen, setNewOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const endRef = useRef(null);

  const list = messages[active] || [];
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [active, list.length]);

  const switchChannel = (n) => {
    setActive(n);
    setChannels(cs => cs.map(c => c.name === n ? { ...c, unread: 0 } : c));
  };

  const send = () => {
    if (!text.trim()) return;
    const msg = { who: "Ava Kim", initials: "AK", time: now(), text: text.trim() };
    setMessages(m => ({ ...m, [active]: [...(m[active] || []), msg] }));
    setText("");
    if (Math.random() > 0.5) {
      setTimeout(() => {
        setMessages(m => ({ ...m, [active]: [...(m[active] || []), { who: "Copilot", initials: "AI", time: now(), text: `Got it — I've noted that in #${active}. Want me to open a ticket?`, ai: true }] }));
      }, 900);
    }
  };

  const react = (i, e) => {
    setMessages(m => {
      const arr = [...(m[active] || [])];
      const msg = { ...arr[i] };
      const existing = (msg.reactions || []).find(r => r.e === e);
      msg.reactions = existing
        ? msg.reactions.map(r => r.e === e ? { ...r, n: r.n + 1 } : r)
        : [...(msg.reactions || []), { e, n: 1 }];
      arr[i] = msg;
      return { ...m, [active]: arr };
    });
  };

  const createChannel = () => {
    const n = newName.trim().replace(/^#/, "").replace(/\s+/g, "-").toLowerCase();
    if (!n) { toast.error("Enter a channel name"); return; }
    if (channels.some(c => c.name === n)) { toast.error("Channel already exists"); return; }
    setChannels([...channels, { name: n, unread: 0 }]);
    setMessages(m => ({ ...m, [n]: [] }));
    setActive(n); setNewOpen(false); setNewName("");
    toast.success(`#${n} created`);
  };

  const filteredChannels = channels.filter(c => !channelSearch || c.name.includes(channelSearch.toLowerCase()));

  return (
    <>
      <div className="-mx-4 lg:-mx-6 -my-6 h-[calc(100vh-3.5rem)] flex">
        {/* Channel list */}
        <div className="w-64 shrink-0 border-r border-border/60 glass p-3 hidden md:flex flex-col">
          <div className="flex items-center gap-2 px-2 py-1.5 mb-3 rounded-lg border border-border bg-surface/60">
            <Search className="size-3.5 text-muted-foreground" />
            <input value={channelSearch} onChange={e => setChannelSearch(e.target.value)} placeholder="Find a channel…" className="bg-transparent text-xs outline-none flex-1 placeholder:text-muted-foreground" />
          </div>
          <div className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground/70 px-2 mb-1 flex items-center justify-between">
            Channels
            <button onClick={() => setNewOpen(true)} className="size-4 grid place-items-center rounded hover:bg-surface"><Plus className="size-3" /></button>
          </div>
          <div className="space-y-0.5 mb-4">
            {filteredChannels.map((c) => {
              const Icon = c.private ? Lock : Hash;
              const on = active === c.name;
              return (
                <button key={c.name} onClick={() => switchChannel(c.name)} className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-md text-sm ${on ? "bg-surface-2 text-foreground" : "text-muted-foreground hover:bg-surface/60 hover:text-foreground"}`}>
                  <Icon className="size-3.5" />
                  <span className="truncate">{c.name}</span>
                  {c.unread > 0 && <span className="ml-auto text-[10px] font-semibold bg-violet text-white px-1.5 rounded">{c.unread}</span>}
                </button>
              );
            })}
          </div>
          <div className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground/70 px-2 mb-1">Direct messages</div>
          <div className="space-y-0.5">
            {dms.map((d) => (
              <button key={d.name} onClick={() => toast(`Opening DM with ${d.name}`)} className="w-full flex items-center gap-2 px-2 py-1.5 rounded-md text-sm text-muted-foreground hover:bg-surface/60 hover:text-foreground">
                <div className="relative">
                  <div className={`size-5 rounded-md grid place-items-center text-[9px] font-semibold text-white ${d.ai ? "bg-gradient-to-br from-violet to-electric" : "bg-gradient-to-br from-electric to-violet"}`}>{d.initials}</div>
                  <span className={`absolute -bottom-0.5 -right-0.5 size-1.5 rounded-full border border-background ${d.status === "online" ? "bg-emerald" : "bg-amber"}`} />
                </div>
                <span className="truncate">{d.name}</span>
                {d.ai && <span className="ml-auto text-[9px] px-1 py-0.5 rounded bg-violet/20 text-violet">AI</span>}
              </button>
            ))}
          </div>
        </div>

        {/* Chat thread */}
        <div className="flex-1 min-w-0 flex flex-col">
          <div className="h-14 border-b border-border/60 px-4 flex items-center gap-3 glass">
            <Hash className="size-4 text-muted-foreground" />
            <div>
              <div className="text-sm font-semibold">{active}</div>
              <div className="text-[11px] text-muted-foreground">{list.length} messages · Ava, Jordan, Maya +9</div>
            </div>
            <div className="ml-auto flex items-center gap-1">
              <button onClick={() => toast.success("Channel pinned")} className="size-8 grid place-items-center rounded-md hover:bg-surface"><Pin className="size-4 text-muted-foreground" /></button>
              <button onClick={() => toast.success("Notifications updated")} className="size-8 grid place-items-center rounded-md hover:bg-surface"><Bell className="size-4 text-muted-foreground" /></button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            <div className="text-center">
              <span className="text-[10px] uppercase tracking-wider text-muted-foreground px-3 py-1 rounded-full bg-surface border border-border">Today</span>
            </div>
            <AnimatePresence initial={false}>
              {list.map((m, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  className="flex gap-3 group">
                  <div className={`size-9 shrink-0 rounded-lg grid place-items-center text-[11px] font-semibold text-white ${m.ai ? "bg-gradient-to-br from-violet to-electric" : "bg-gradient-to-br from-electric to-violet"}`}>{m.initials}</div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline gap-2">
                      <span className="text-sm font-semibold">{m.who}</span>
                      {m.ai && <span className="text-[9px] px-1 py-0.5 rounded bg-violet/20 text-violet font-semibold">AI</span>}
                      <span className="text-[11px] text-muted-foreground">{m.time}</span>
                      <div className="ml-auto opacity-0 group-hover:opacity-100 flex gap-1">
                        {["👍", "🚀", "🎉", "❤️"].map(e => (<button key={e} onClick={() => react(i, e)} className="text-xs px-1 rounded hover:bg-surface">{e}</button>))}
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{m.text}</p>
                    {m.reactions && m.reactions.length > 0 && (
                      <div className="mt-1.5 flex gap-1">
                        {m.reactions.map((r, j) => (<button key={j} onClick={() => react(i, r.e)} className="text-xs px-1.5 py-0.5 rounded-full bg-surface-2 border border-border hover:border-violet/40">{r.e} {r.n}</button>))}
                      </div>
                    )}
                    {m.thread && (
                      <button onClick={() => toast("Thread view — demo")} className="mt-1.5 text-[11px] text-electric hover:underline flex items-center gap-1">
                        <div className="flex -space-x-1"><div className="size-4 rounded-sm bg-violet" /><div className="size-4 rounded-sm bg-electric" /></div>
                        {m.thread} replies · last 2m ago
                      </button>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            <div ref={endRef} />
          </div>

          <div className="p-4 border-t border-border/60">
            <div className="rounded-xl border border-border bg-surface/60 focus-within:glow-ring transition-shadow p-2">
              <textarea rows={1} value={text} onChange={e => setText(e.target.value)}
                onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
                placeholder={`Message #${active}`} className="w-full bg-transparent outline-none text-sm placeholder:text-muted-foreground px-2 py-1 resize-none" />
              <div className="flex items-center gap-1">
                <button onClick={() => toast("Attach file — demo")} className="size-7 grid place-items-center rounded-md hover:bg-surface text-muted-foreground"><Paperclip className="size-3.5" /></button>
                <button onClick={() => setText(t => t + " 🚀")} className="size-7 grid place-items-center rounded-md hover:bg-surface text-muted-foreground"><Smile className="size-3.5" /></button>
                <button onClick={() => setText(t => t + " @")} className="size-7 grid place-items-center rounded-md hover:bg-surface text-muted-foreground"><AtSign className="size-3.5" /></button>
                <button onClick={send} className="ml-auto inline-flex items-center gap-1.5 rounded-md bg-gradient-to-r from-violet to-electric px-3 py-1.5 text-xs font-medium text-white disabled:opacity-50" disabled={!text.trim()}><Send className="size-3.5" />Send</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Dialog open={newOpen} onOpenChange={setNewOpen}>
        <DialogContent className="bg-card border-border">
          <DialogHeader><DialogTitle>New channel</DialogTitle></DialogHeader>
          <div><Label className="text-xs">Name</Label><Input autoFocus value={newName} onChange={e => setNewName(e.target.value)} placeholder="release-planning" className="mt-1" /></div>
          <DialogFooter>
            <button onClick={() => setNewOpen(false)} className="px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground">Cancel</button>
            <button onClick={createChannel} className="px-3 py-2 rounded-lg bg-gradient-to-r from-violet to-electric text-sm font-medium text-white">Create</button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}