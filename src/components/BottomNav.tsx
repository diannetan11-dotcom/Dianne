import { NavLink } from 'react-router-dom';
import { LayoutDashboard, History, CalendarDays, ShieldCheck } from 'lucide-react';
import { cn } from '../lib/utils';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: History, label: 'History', path: '/history' },
  { icon: CalendarDays, label: 'Calendar', path: '/calendar' },
  { icon: ShieldCheck, label: 'Admin', path: '/admin' },
];

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-[max(16px,env(safe-area-inset-bottom))] pt-3 bg-surface border-t border-outline-variant">
      {navItems.map(({ icon: Icon, label, path }) => (
        <NavLink
          key={path}
          to={path}
          className={({ isActive }) =>
            cn(
              "flex flex-col items-center justify-center transition-all group",
              isActive ? "text-primary font-bold" : "text-secondary opacity-70 hover:text-primary"
            )
          }
        >
          {({ isActive }) => (
            <>
              <Icon 
                size={24} 
                strokeWidth={isActive ? 2.5 : 2}
                className={cn("mb-1", isActive && "fill-primary/10")} 
              />
              <span className="text-[11px] font-semibold uppercase tracking-wider">{label}</span>
              {isActive && (
                <div className="absolute -bottom-1 w-1 h-1 bg-primary rounded-full" />
              )}
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
