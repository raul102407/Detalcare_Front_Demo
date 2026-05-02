import { Calendar, Home, User } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: any[]) {
  return twMerge(clsx(inputs));
}

export default function BottomNav() {
  const location = useLocation();

  const navItems = [
    { label: '首页', icon: Home, path: '/', id: 'home' },
    { label: '预约', icon: Calendar, path: '/booking', id: 'booking' },
    { label: '我的', icon: User, path: '/profile', id: 'profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 bg-white border-t border-slate-100 shadow-[0_-4px_15px_rgba(42,124,246,0.04)] flex justify-around items-center px-4 py-2 pb-safe">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
        const Icon = item.icon;
        
        return (
          <Link
            key={item.id}
            to={item.path}
            className={cn(
              "flex flex-col items-center justify-center transition-all active:scale-95 duration-150",
              isActive ? "text-primary scale-105" : "text-slate-400"
            )}
          >
            <Icon className={cn("w-6 h-6", isActive && "fill-current")} />
            <span className="font-heading text-[11px] font-medium mt-1">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
