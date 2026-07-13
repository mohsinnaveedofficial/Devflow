import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";


export default function Stat({ icon: Icon, label, value, delta, tone = "violet" }) {
  const tones = {
    violet: "from-violet/20 to-violet/0 text-violet",
    electric: "from-electric/20 to-electric/0 text-electric",
    emerald: "from-emerald/20 to-emerald/0 text-emerald",
    amber: "from-amber/20 to-amber/0 text-amber",
  };
  return (
    <motion.div initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} whileHover={{y:-3}} transition={{type:"spring",stiffness:260,damping:22}}
      className="card-elev p-4 relative overflow-hidden group">
      <div className={`absolute -top-10 -right-10 size-32 rounded-full bg-gradient-to-br ${tones[tone]} blur-2xl opacity-70 group-hover:opacity-100 transition`} />
      <div className="flex items-center justify-between relative">
        <div className={`size-9 grid place-items-center rounded-lg bg-gradient-to-br ${tones[tone]} border border-border`}><Icon className="size-4" /></div>
        <span className="text-[11px] inline-flex items-center gap-0.5 text-emerald font-medium"><ArrowUpRight className="size-3" />{delta}</span>
      </div>
      <div className="mt-3 relative">
        <div className="text-[11px] uppercase tracking-wider text-muted-foreground">{label}</div>
        <div className="font-display text-2xl font-semibold mt-0.5">{value}</div>
      </div>
    </motion.div>
  );
}
