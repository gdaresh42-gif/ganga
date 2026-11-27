import { ClipboardCheck, FileUp, Home, SearchCheck } from 'lucide-react';
import { UIStrings } from '../data/translations';
import { ScreenId } from '../types/scheme';

interface MobileBottomNavProps {
  ui: UIStrings;
  activeScreen: ScreenId;
  onSelectScreen: (screen: ScreenId) => void;
  actionRequiredCount: number;
}

export function MobileBottomNav({
  ui,
  activeScreen,
  onSelectScreen,
  actionRequiredCount,
}: MobileBottomNavProps) {
  const items: Array<{ id: ScreenId; label: string; icon: typeof Home; badge?: number }> = [
    { id: 'home', label: ui.navHome, icon: Home },
    { id: 'eligibility', label: ui.navCheck, icon: SearchCheck },
    { id: 'documents', label: ui.navDocs, icon: FileUp },
    { id: 'status', label: ui.navStatus, icon: ClipboardCheck, badge: actionRequiredCount },
  ];

  return (
    <nav
      aria-label="Primary mobile navigation"
      className="sticky bottom-0 z-30 h-16 bg-white border-t-2 border-slate-300 grid grid-cols-4 items-center shrink-0"
    >
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = activeScreen === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectScreen(item.id)}
            aria-current={isActive ? 'page' : undefined}
            className={`relative h-full min-h-[48px] flex flex-col items-center justify-center gap-0.5 px-1 transition-colors ${
              isActive
                ? 'bg-[#0B2545] text-white'
                : 'text-slate-800 hover:bg-slate-100'
            }`}
          >
            <div className="relative flex items-center justify-center">
              <Icon className={`w-6 h-6 ${isActive ? 'stroke-[2.5]' : 'stroke-[2]'}`} />
              {item.badge && item.badge > 0 ? (
                <span
                  aria-label={`${item.badge} action needed`}
                  className={`absolute -top-1.5 -right-3 min-w-[18px] h-[18px] px-1 rounded-full text-[11px] font-extrabold font-mono-tabular flex items-center justify-center ${
                    isActive
                      ? 'bg-[#FDE047] text-slate-950'
                      : 'bg-[#C2410C] text-white'
                  }`}
                >
                  {item.badge}
                </span>
              ) : null}
            </div>
            <span className="text-xs font-bold leading-tight whitespace-nowrap truncate max-w-full">
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
