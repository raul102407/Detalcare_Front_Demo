import { Bell, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface HeaderProps {
  title: string;
  showBack?: boolean;
}

export default function Header({ title, showBack }: HeaderProps) {
  const navigate = useNavigate();

  return (
    <header className="bg-white border-b border-slate-100 shadow-sm fixed top-0 w-full z-50">
      <div className="flex justify-between items-center w-full px-4 h-14 max-w-md mx-auto">
        <div className="flex items-center gap-3">
          {showBack && (
            <button onClick={() => navigate(-1)} className="p-1 hover:bg-slate-50 rounded-full transition-colors">
              <ChevronLeft className="w-6 h-6 text-primary" />
            </button>
          )}
          <h1 className="text-lg font-bold tracking-tight text-primary">{title}</h1>
        </div>
        <button className="text-slate-500 hover:bg-slate-50 p-2 rounded-full transition-colors">
          <Bell className="w-6 h-6" />
        </button>
      </div>
    </header>
  );
}
