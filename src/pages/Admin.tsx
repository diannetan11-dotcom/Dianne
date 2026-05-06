import { motion } from 'motion/react';
import { Search, ClipboardList, Plane, CheckCircle2, ChevronRight } from 'lucide-react';
import { RECENT_REQUESTS } from '../constants';
import { LeaveStatus } from '../types';
import { cn } from '../lib/utils';

export default function AdminScreen() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="px-4 py-6 space-y-6"
    >
      <header>
        <h2 className="text-3xl font-extrabold tracking-tight">Admin Portal</h2>
      </header>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-outline opacity-40" size={20} />
        <input 
          type="text" 
          placeholder="Search employees by name, ID or department"
          className="w-full bg-surface-container-lowest border border-outline-variant py-4 pl-12 pr-4 rounded-xl text-sm font-medium focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all shadow-sm"
        />
      </div>

      <section className="grid grid-cols-1 gap-4">
        <StatCard 
          icon={ClipboardList} 
          label="Pending Requests" 
          value={24} 
          subtitle="6 require immediate action"
          color="text-primary"
          iconColor="text-primary"
          warning
        />
        <StatCard 
          icon={Plane} 
          label="On Leave Today" 
          value={12} 
          subtitle="Across 4 departments"
          iconColor="text-secondary"
        />
        <StatCard 
          icon={CheckCircle2} 
          label="Approval Rate" 
          value="94%" 
          subtitle="Avg. 1.2 days processing time"
          iconColor="text-primary"
        />
      </section>

      <section className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold">Department Overview</h3>
          <button className="text-[11px] font-bold text-primary flex items-center gap-1 hover:underline">
            View full report <ChevronRight size={14} />
          </button>
        </div>
        
        <div className="flex gap-2 mb-8">
          <button className="px-4 py-1.5 bg-primary text-on-primary rounded-lg text-xs font-bold flex-1">This Month</button>
          <button className="px-4 py-1.5 bg-surface-container-high text-on-surface-variant rounded-lg text-xs font-bold flex-1">Last Month</button>
        </div>

        <div className="flex items-end justify-between h-32 gap-4 px-4 pb-2 border-b border-outline-variant">
          {['Eng', 'Sales', 'Design', 'HR'].map((dept, i) => (
            <div key={dept} className="flex-1 flex flex-col items-center gap-2">
              <motion.div 
                initial={{ height: 0 }}
                animate={{ height: `${[60, 40, 80, 50][i]}%` }}
                className="w-full bg-primary/20 rounded-t-lg relative group cursor-pointer hover:bg-primary/40 transition-colors"
              />
              <span className="text-[10px] font-extrabold opacity-40 uppercase tracking-wider">{dept}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-lg font-bold">Recent Leave Requests</h3>
        <div className="space-y-3">
          {RECENT_REQUESTS.map((req, i) => (
            <AdminRequestCard key={i} {...req} />
          ))}
        </div>
      </section>
    </motion.div>
  );
}

function StatCard({ icon: Icon, label, value, subtitle, warning, iconColor }: any) {
  return (
    <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded-2xl relative shadow-sm hover:shadow-md transition-shadow group">
      <div className="flex justify-between items-start">
        <div className="space-y-2">
          <p className="text-[10px] font-bold text-on-surface-variant/60 uppercase tracking-widest">{label}</p>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-extrabold text-on-surface group-hover:text-primary transition-colors">{value}</span>
            {warning && <span className="text-error font-extrabold">!</span>}
          </div>
          <p className="text-[11px] font-bold text-on-surface-variant/80 tracking-tight">{subtitle}</p>
        </div>
        <Icon size={24} className={cn("opacity-60", iconColor)} />
      </div>
    </div>
  )
}

function AdminRequestCard({ userName, userInitials, type, startDate, endDate, status }: any) {
  const isPending = status === LeaveStatus.PENDING;

  return (
    <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-4 flex items-center justify-between hover:border-primary/20 transition-all cursor-pointer">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-primary font-extrabold text-xs">
          {userInitials}
        </div>
        <div>
          <p className="font-bold leading-tight">{userName}</p>
          <p className="text-[10px] font-medium text-on-surface-variant opacity-60 uppercase">{type}</p>
        </div>
      </div>
      <div className="text-right">
        <span className={cn(
          "px-2 py-0.5 rounded text-[9px] font-extrabold uppercase tracking-widest mb-1 inline-block",
          isPending ? "bg-error/10 text-error" : "bg-primary/10 text-primary"
        )}>
          {status}
        </span>
        <p className="text-[9px] font-bold text-on-surface-variant/40 tracking-tighter">{startDate} - {endDate}</p>
      </div>
    </div>
  )
}
