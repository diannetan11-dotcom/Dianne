import { motion } from 'motion/react';
import { Palmtree, Stethoscope, User, MinusCircle, Plus, CheckCircle2, Calendar } from 'lucide-react';
import { DUMMY_USER_STATS } from '../constants';
import { LeaveType } from '../types';
import { cn } from '../lib/utils';

export default function Dashboard() {
  const stats = DUMMY_USER_STATS;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="px-4 py-6 space-y-8"
    >
      <section>
        <h2 className="text-2xl font-bold text-on-surface">Good Morning, Sarah</h2>
        <p className="text-on-surface-variant">Here is your leave summary for 2024.</p>
      </section>

      <section className="grid grid-cols-1 gap-4">
        {/* Total Annual Leave Card */}
        <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded-2xl relative overflow-hidden shadow-sm">
          <div className="relative z-10">
            <p className="text-[11px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">Total Annual Leave</p>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-extrabold text-primary">25</span>
              <span className="text-lg text-on-surface-variant font-medium">days</span>
            </div>
          </div>
          <Calendar className="absolute -right-6 -bottom-6 w-32 h-32 text-primary/5" />
          <p className="mt-4 text-[11px] text-on-surface-variant italic">Accrued Jan 1st — Dec 31st</p>
        </div>

        {/* Remaining Days Card */}
        <div className="bg-primary p-6 rounded-2xl text-on-primary shadow-lg shadow-primary/20">
          <p className="text-[11px] font-bold opacity-80 uppercase tracking-widest mb-1">Remaining Days</p>
          <div className="flex items-baseline gap-1">
            <span className="text-4xl font-extrabold">12</span>
            <span className="text-lg opacity-80 font-medium">days</span>
          </div>
          <div className="mt-6">
            <div className="w-full bg-white/20 h-2.5 rounded-full overflow-hidden">
              <div 
                className="bg-white h-full transition-all duration-1000 ease-out" 
                style={{ width: '48%' }} 
              />
            </div>
            <p className="text-[11px] mt-2 font-medium opacity-90 text-right">48% of allowance remaining</p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-lg font-bold text-on-surface">Leave Breakdown</h3>
        <div className="grid grid-cols-2 gap-3">
          <BreakdownCard 
            icon={Palmtree} 
            label="Annual Leave" 
            days={stats.breakdown[LeaveType.ANNUAL]} 
            color="bg-primary/10 text-primary"
          />
          <BreakdownCard 
            icon={Stethoscope} 
            label="MC" 
            days={stats.breakdown[LeaveType.SICK]} 
            color="bg-error-container text-error"
          />
          <BreakdownCard 
            icon={User} 
            label="Emergency" 
            days={stats.breakdown[LeaveType.EMERGENCY]} 
            color="bg-secondary-container text-secondary"
          />
          <BreakdownCard 
            icon={MinusCircle} 
            label="Non Pay" 
            days={stats.breakdown[LeaveType.NON_PAY]} 
            color="bg-surface-container-high text-on-surface-variant"
          />
        </div>
      </section>

      <section className="bg-surface-container-lowest border border-outline-variant p-6 rounded-2xl">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold">Monthly Absence Trends</h3>
          <span className="text-xs font-bold text-on-surface-variant opacity-60">JAN — JUL 2024</span>
        </div>
        <div className="flex items-end justify-between h-24 gap-1.5 px-2">
          {[20, 45, 65, 40, 90, 25, 75].map((height, i) => (
            <motion.div 
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${height}%` }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              className={cn(
                "flex-1 rounded-t-sm",
                height > 60 ? "bg-primary" : "bg-primary/30"
              )}
            />
          ))}
        </div>
        <div className="flex justify-between mt-3 text-[9px] font-bold text-on-surface-variant opacity-40 uppercase tracking-tighter">
          {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'].map(m => <span key={m}>{m}</span>)}
        </div>
      </section>

      <section className="bg-surface-container-low border border-primary/20 p-4 rounded-xl border-l-4 border-l-primary flex items-center justify-between">
        <div className="flex items-center gap-3">
          <CheckCircle2 className="text-primary" size={24} />
          <div>
            <p className="text-sm font-bold">Upcoming: Vacation (3 days)</p>
            <p className="text-[11px] text-on-surface-variant">Confirmed by manager</p>
          </div>
        </div>
        <span className="text-[10px] font-bold bg-surface-container-highest px-2 py-1 rounded-full text-primary">Starts in 12 days</span>
      </section>

      <button className="fixed bottom-24 right-5 w-14 h-14 bg-primary text-on-primary rounded-2xl shadow-xl shadow-primary/30 flex items-center justify-center z-50 active:scale-90 transition-transform hover:scale-105">
        <Plus size={32} strokeWidth={3} />
      </button>
    </motion.div>
  );
}

function BreakdownCard({ icon: Icon, label, days, color }: { icon: any, label: string, days: number, color: string }) {
  return (
    <div className="bg-surface-container-lowest border border-outline-variant p-4 rounded-xl flex items-center gap-4 transition-all hover:border-primary/30">
      <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center", color)}>
        <Icon size={20} />
      </div>
      <div>
        <p className="text-[11px] font-bold text-on-surface-variant opacity-70 leading-none mb-1">{label}</p>
        <p className="text-lg font-extrabold leading-none">{days} Days</p>
      </div>
    </div>
  )
}
