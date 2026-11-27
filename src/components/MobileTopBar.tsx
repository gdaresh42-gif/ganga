import { ArrowLeft, Languages, Volume2, VolumeX } from 'lucide-react';
import { LANGUAGE_OPTIONS, UIStrings } from '../data/translations';
import { Language } from '../types/scheme';

interface MobileTopBarProps {
  ui: UIStrings;
  language: Language;
  showBack?: boolean;
  onBack?: () => void;
  onOpenLanguageSheet: () => void;
  isSpeaking: boolean;
  onToggleSpeak: () => void;
}

export function MobileTopBar({
  ui,
  language,
  showBack,
  onBack,
  onOpenLanguageSheet,
  isSpeaking,
  onToggleSpeak,
}: MobileTopBarProps) {
  const currentLang = LANGUAGE_OPTIONS.find((l) => l.code === language) || LANGUAGE_OPTIONS[0];

  return (
    <header className="sticky top-0 z-30 h-14 bg-white border-b-2 border-slate-200 px-3 flex items-center justify-between gap-2 shrink-0">
      <div className="flex items-center gap-1.5 min-w-0">
        {showBack && onBack ? (
          <button
            type="button"
            onClick={onBack}
            aria-label={ui.backButton}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-900 hover:bg-slate-100 active:scale-[0.97] transition-transform"
          >
            <ArrowLeft className="w-6 h-6 stroke-[2.5]" />
          </button>
        ) : null}
        <span className="text-xl font-extrabold tracking-tight text-[#0B2545] whitespace-nowrap truncate">
          {ui.appName}
        </span>
      </div>

      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={onToggleSpeak}
          aria-label={isSpeaking ? ui.stopListeningButton : ui.listenButton}
          className={`min-h-[44px] px-2.5 rounded-xl border-2 text-sm font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${
            isSpeaking
              ? 'bg-[#C2410C] border-[#C2410C] text-white'
              : 'bg-slate-50 border-slate-300 text-slate-900 hover:bg-slate-100'
          }`}
        >
          {isSpeaking ? (
            <VolumeX className="w-5 h-5 shrink-0" />
          ) : (
            <Volume2 className="w-5 h-5 shrink-0" />
          )}
          <span className="hidden min-[360px]:inline">
            {isSpeaking ? ui.stopListeningButton : ui.listenButton}
          </span>
        </button>

        <button
          type="button"
          onClick={onOpenLanguageSheet}
          aria-label={ui.languageButtonLabel}
          className="min-h-[44px] px-3 rounded-xl bg-[#0B2545] text-white text-sm font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 hover:bg-[#143763] active:scale-[0.98] transition-transform"
        >
          <Languages className="w-5 h-5 shrink-0" />
          <span>{currentLang.shortLabel}</span>
        </button>
      </div>
    </header>
  );
}
