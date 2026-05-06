import { Bell } from 'lucide-react';

export default function TopAppBar() {
  return (
    <header className="sticky top-0 w-full z-40 flex items-center justify-between px-4 py-3 bg-surface/90 backdrop-blur-md border-b border-outline-variant">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full overflow-hidden border border-outline-variant shadow-sm">
          <img 
            alt="Profile" 
            className="w-full h-full object-cover"
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150" 
          />
        </div>
        <h1 className="text-xl font-extrabold tracking-tight text-primary">TimeOff</h1>
      </div>
      <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-variant/50 transition-colors text-primary relative">
        <Bell size={24} />
        <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full border-2 border-surface" />
      </button>
    </header>
  );
}
