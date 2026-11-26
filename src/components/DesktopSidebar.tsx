import React from 'react';
import { BarChart2, Calendar, LayoutGrid, Leaf } from 'lucide-react';
import { Gender, MainTab } from '../types';
import { CharacterAvatar } from './CharacterPose';

interface DesktopSidebarProps {
  activeTab: MainTab;
  gender: Gender;
  onSelectTab: (tab: MainTab) => void;
  onOpenProfile: () => void;
}

const TABS: { id: MainTab; label: string; icon: React.ComponentType<{ className?: string; strokeWidth?: number }> }[] = [
  { id: 'today', label: 'Bugün', icon: Leaf },
  { id: 'routines', label: 'Rutinler', icon: LayoutGrid },
  { id: 'programs', label: 'Programım', icon: Calendar },
  { id: 'progress', label: 'İlerleme', icon: BarChart2 },
];

export const DesktopSidebar: React.FC<DesktopSidebarProps> = ({
  activeTab,
  gender,
  onSelectTab,
  onOpenProfile,
}) => {
  return (
    <aside className="hidden md:flex md:flex-col md:w-64 lg:w-72 shrink-0 bg-[#FCFAF7] border-r border-[#2D1E18]/8 min-h-screen sticky top-0 px-5 py-7 justify-between">
      <div>
        <div className="px-3 mb-8 flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#C85A32] text-white flex items-center justify-center">
            <Leaf className="w-5 h-5" strokeWidth={2} />
          </div>
          <span className="text-xl font-bold tracking-tight text-[#2D1E18] whitespace-nowrap">
            Esne
          </span>
        </div>

        <nav aria-label="Masaüstü ana menü" className="space-y-1.5">
          {TABS.map(({ id, label, icon: Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelectTab(id)}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-[#F9EAE4] text-[#C85A32]'
                    : 'text-[#5A4942] hover:bg-[#2D1E18]/4 hover:text-[#2D1E18]'
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" strokeWidth={isActive ? 2.2 : 1.75} />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="pt-4 border-t border-[#2D1E18]/8">
        <button
          type="button"
          onClick={onOpenProfile}
          className="w-full flex items-center gap-3 p-2.5 rounded-2xl hover:bg-[#F9EAE4]/60 transition-colors text-left cursor-pointer"
        >
          <CharacterAvatar gender={gender} size="md" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-[#2D1E18] truncate">Profil ve Ayarlar</p>
            <p className="text-xs text-[#6B574E] truncate">
              {gender === 'male' ? 'Erkek karakter aktif' : 'Kadın karakter aktif'}
            </p>
          </div>
        </button>
      </div>
    </aside>
  );
};
