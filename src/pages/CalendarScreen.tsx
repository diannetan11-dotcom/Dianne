import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, User } from 'lucide-react';
import { TEAM_MEMBERS_OUT } from '../constants';
import { cn } from '../lib/utils';
import { LeaveType } from '../types';

export default function CalendarScreen() {
  const days = Array.from({ length: 30 }, (_, i) => i + 1);
  const weekDays = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="px-4 py-6 space-y-6"
    >
      <header className="flex items-center justify-between">
        <div className="space-y-0.5">
          <h2 className="text-2xl font-bold">Company Calendar</h2>
          <p className="text-sm text-on-surface-variant font-medium">Team availability for October</p>
        </div>
        <div className="flex gap-2">
          <NavButton icon={ChevronLeft} />
          <NavButton icon={ChevronRight} />
        </div>
      </header>

      <section className="bg-surface-container-lowest border border-outline-variant rounded-2xl overflow-hidden shadow-sm">
        <div className="grid grid-cols-7 bg-surface-container-low border-b border-outline-variant">
          {weekDays.map(d => (
            <div key={d} className="py-3 text-center text-[10px] font-bold text-on-surface-variant opacity-60">
              {d}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7">
          {/* Calendar placeholder dates */}
          {[29, 30].map(d => (
            <div key={d} className="aspect-square p-2 border-r border-b border-outline-variant opacity-25 bg-surface-dim/20 text-right flex flex-col justify-between">
              <span className="text-[10px] font-bold">{d}</span>
            </div>
          ))}
          {days.map(d => (
            <div key={d} className={cn(
              "aspect-square p-2 border-r border-b border-outline-variant text-right flex flex-col justify-between relative group hover:bg-primary/5 transition-colors",
              d === 3 && "bg-primary/5 shadow-inner"
            )}>
              <span className={cn("text-[11px] font-bold", d === 3 && "text-primary")}>{d}</span>
              {d === 1 && <div className="h-1 w-full bg-primary/20 rounded-full" />}
              {d === 3 && (
                <div className="space-y-0.5">
                  <div className="h-1.5 w-full bg-primary rounded-full" />
                  <div className="h-1.5 w-2/3 bg-secondary/30 rounded-full ml-auto" />
                </div>
              )}
              {d === 11 && (
                <div className="h-1.5 w-full bg-error/20 rounded-full" />
              )}
            </div>
          ))}
        </div>
      </section>

      <div className="flex flex-wrap gap-4 px-1">
        <LegendItem color="bg-primary" label="Sick Leave" />
        <LegendItem color="bg-primary/30" label="Annual Leave" />
        <LegendItem color="bg-error/40" label="Public Holiday" />
      </div>

      <section className="space-y-4 pt-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold">Who's Out Today</h3>
          <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-[11px] font-bold">4 Employees</span>
        </div>
        <div className="space-y-3">
          {TEAM_MEMBERS_OUT.map((member, i) => (
            <LeaveCard key={i} {...member} />
          ))}
        </div>
      </section>
    </motion.div>
  );
}

function NavButton({ icon: Icon }: { icon: any }) {
  return (
    <button className="p-2 rounded-xl border border-outline-variant bg-surface hover:bg-surface-variant/50 transition-all text-on-surface-variant">
      <Icon size={20} />
    </button>
  )
}

function LegendItem({ color, label }: { color: string, label: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className={cn("w-3 h-3 rounded-full", color)} />
      <span className="text-[11px] font-bold text-on-surface-variant">{label}</span>
    </div>
  )
}

function LeaveCard({ name, role, type, status, avatar, initials }: any) {
  const isSick = type === LeaveType.SICK;
  const isMaternity = type === LeaveType.MATERNITY;

  return (
    <div className="bg-surface-container-lowest border border-outline-variant p-4 rounded-2xl flex items-center justify-between hover:shadow-md transition-all">
      <div className="flex items-center gap-4">
        <div className={cn(
          "w-12 h-12 rounded-full overflow-hidden border border-outline-variant flex items-center justify-center",
          initials ? "bg-secondary-container" : "transparent"
        )}>
          {avatar ? (
            <img src={avatar} alt={name} className="w-full h-full object-cover" />
          ) : (
            <span className="text-on-secondary-container font-extrabold">{initials}</span>
          )}
        </div>
        <div>
          <p className="font-extrabold text-on-surface leading-tight">{name}</p>
          <p className="text-xs text-on-surface-variant opacity-70 font-medium">{role}</p>
        </div>
      </div>
      <div className="text-right">
        <div className={cn(
          "px-2 py-0.5 rounded text-[10px] font-bold mb-1 inline-block uppercase",
          isSick ? "bg-error/10 text-error" : 
          isMaternity ? "bg-secondary-container text-on-secondary-container" : 
          "bg-primary/10 text-primary"
        )}>
          {type}
        </div>
        <p className="text-[10px] font-bold text-on-surface-variant opacity-60 tracking-wider uppercase">{status}</p>
      </div>
    </div>
  )
}
