import React from 'react';
import { BarChart2, Calendar, LayoutGrid, Leaf } from 'lucide-react';
import { MainTab } from '../types';

interface BottomNavProps {
  activeTab: MainTab;
  onSelectTab: (tab: MainTab) => void;
}

const TABS: { id: MainTab; label: string; icon: React.ComponentType<{ className?: string; strokeWidth?: number }> }[] = [
  { id: 'today', label: 'Bugün', icon: Leaf },
  { id: 'routines', label: 'Rutinler', icon: LayoutGrid },
  { id: 'programs', label: 'Programım', icon: Calendar },
  { id: 'progress', label: 'İlerleme', icon: BarChart2 },
];

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onSelectTab }) => {
  return (
    <nav
      aria-label="Ana menü"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FCFAF7]/95 backdrop-blur-md rounded-t-[24px] shadow-[0_-6px_24px_rgba(45,30,24,0.08)] border-t border-[#2D1E18]/5 pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-4 h-16 max-w-lg mx-auto px-2">
        {TABS.map(({ id, label, icon: Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelectTab(id)}
              aria-current={isActive ? 'page' : undefined}
              className={`min-h-[44px] flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C85A32] rounded-xl ${
                isActive ? 'text-[#C85A32]' : 'text-[#5A4942] hover:text-[#2D1E18]'
              }`}
            >
              <Icon className="w-5 h-5" strokeWidth={isActive ? 2.2 : 1.7} />
              <span className="text-[11px] font-semibold tracking-tight whitespace-nowrap">
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
