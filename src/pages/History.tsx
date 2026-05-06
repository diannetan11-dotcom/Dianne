import { motion } from 'motion/react';
import { NavLink } from 'react-router-dom';
import { ArrowRight, Upload, FileText, CheckCircle2, XCircle } from 'lucide-react';
import { RECENT_REQUESTS } from '../constants';
import { LeaveStatus, LeaveType } from '../types';
import { cn } from '../lib/utils';

export default function HistoryScreen() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="px-4 py-6 space-y-8"
    >
      <header>
        <h2 className="text-3xl font-extrabold tracking-tight">Leave History</h2>
        <p className="text-on-surface-variant font-medium">Review and manage team absence records.</p>
      </header>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold">Recent Requests</h3>
          <span className="text-[11px] font-bold text-primary bg-primary/10 px-3 py-1 rounded-lg">12 New This Week</span>
        </div>
        
        <div className="space-y-3">
          {RECENT_REQUESTS.map((request) => (
            <RequestCard key={request.id} {...request} />
          ))}
        </div>
      </section>

      <section className="bg-surface-container-lowest border border-outline-variant rounded-2xl overflow-hidden shadow-lg shadow-surface-dim/20">
        <div className="p-6 bg-surface-container-low border-b border-outline-variant">
          <h3 className="text-xl font-bold mb-4">Request Details</h3>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold text-sm">
              JD
            </div>
            <p className="text-lg font-bold">Jane Doe</p>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div className="space-y-3">
            <label className="text-[10px] font-extrabold text-on-surface-variant uppercase tracking-[0.2em] opacity-60">Leave Period</label>
            <div className="flex items-center justify-between p-4 bg-surface border border-outline-variant rounded-xl group hover:border-primary/30 transition-colors">
              <div className="text-center flex-1">
                <p className="text-[10px] font-bold text-secondary opacity-60 uppercase mb-1">Start</p>
                <p className="text-xl font-extrabold">Oct 14</p>
              </div>
              <div className="px-4 text-outline opacity-30">
                <ArrowRight size={24} />
              </div>
              <div className="text-center flex-1">
                <p className="text-[10px] font-bold text-secondary opacity-60 uppercase mb-1">End</p>
                <p className="text-xl font-extrabold">Oct 18</p>
              </div>
            </div>
            <p className="text-sm text-on-surface-variant italic opacity-80 pt-1">"Family vacation scheduled months ago."</p>
          </div>

          <div className="space-y-3">
            <label className="text-[10px] font-extrabold text-on-surface-variant uppercase tracking-[0.2em] opacity-60">Manager Note</label>
            <textarea 
              className="w-full h-24 p-4 bg-surface border border-outline-variant rounded-xl text-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all placeholder:text-outline/40" 
              placeholder="Add private manager notes here..."
            />
          </div>

          <div className="space-y-4">
            <label className="text-[10px] font-extrabold text-on-surface-variant uppercase tracking-[0.2em] opacity-60">Supporting Documents</label>
            <div className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-outline-variant rounded-xl bg-surface-container-lowest hover:bg-primary/5 hover:border-primary transition-all cursor-pointer group">
              <Upload className="text-outline group-hover:text-primary transition-colors mb-2" size={28} />
              <p className="text-xs font-bold text-center text-on-surface-variant group-hover:text-primary transition-colors">
                Upload Medical Certificate<br/>
                <span className="text-[10px] opacity-40 font-medium">(PDF, JPG, PNG)</span>
              </p>
            </div>

            <div className="flex items-center justify-between p-3 bg-white border border-outline-variant rounded-xl group hover:shadow-sm transition-all">
              <div className="flex items-center gap-3 overflow-hidden">
                <FileText className="text-error" size={20} />
                <span className="text-xs font-bold truncate text-on-surface">medical_certificate.pdf</span>
              </div>
              <button className="text-xs font-extrabold text-primary px-3 py-1 rounded-lg hover:bg-primary/5">
                View
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 pt-2">
            <button className="h-14 w-full bg-primary text-on-primary rounded-xl font-bold hover:opacity-90 active:scale-98 transition-all flex items-center justify-center gap-2">
              <CheckCircle2 size={20} />
              Approve Request
            </button>
            <button className="h-14 w-full border-2 border-error text-error rounded-xl font-bold hover:bg-error/5 active:scale-98 transition-all flex items-center justify-center gap-2">
              <XCircle size={20} />
              Decline
            </button>
          </div>
        </div>
      </section>
    </motion.div>
  );
}

function RequestCard({ userName, userInitials, type, startDate, endDate, status }: any) {
  const isPending = status === LeaveStatus.PENDING;

  return (
    <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-4 hover:shadow-md transition-all cursor-pointer active:scale-98 relative group">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={cn(
            "w-12 h-12 rounded-xl flex items-center justify-center text-primary font-bold text-sm",
            isPending ? "bg-surface-variant" : "bg-surface-container-high"
          )}>
            {userInitials}
          </div>
          <div>
            <p className="text-lg font-bold leading-tight">{userName}</p>
            <p className="text-xs text-on-surface-variant font-medium opacity-70">
              {type} • {startDate} - {endDate}
            </p>
          </div>
        </div>
        <span className={cn(
          "px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1.5 uppercase tracking-wider",
          isPending ? "bg-secondary-container/30 text-secondary" : "bg-primary/10 text-primary"
        )}>
          <div className={cn("w-1.5 h-1.5 rounded-full", isPending ? "bg-secondary" : "bg-primary")} />
          {status}
        </span>
      </div>
    </div>
  )
}
