import { Check, X } from 'lucide-react';
import { LANGUAGE_OPTIONS, UIStrings } from '../data/translations';
import { Language } from '../types/scheme';

interface LanguageSheetProps {
  open: boolean;
  onClose: () => void;
  language: Language;
  onSelectLanguage: (lang: Language) => void;
  ui: UIStrings;
}

export function LanguageSheet({
  open,
  onClose,
  language,
  onSelectLanguage,
  ui,
}: LanguageSheetProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lang-sheet-title"
      className="absolute inset-0 z-50 bg-slate-950/60 flex items-end"
      onClick={onClose}
    >
      <div
        className="w-full bg-white rounded-t-3xl border-t-2 border-slate-300 p-5 pb-6 max-h-[85%] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-12 h-1.5 bg-slate-300 rounded-full mx-auto mb-4" />
        <div className="flex items-start justify-between gap-3 mb-2">
          <div>
            <h2 id="lang-sheet-title" className="text-xl font-extrabold text-slate-950">
              {ui.chooseLanguageTitle}
            </h2>
            <p className="text-sm text-slate-700 mt-1 leading-snug">
              {ui.chooseLanguageSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={ui.cancelBtn}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border-2 border-slate-300 text-slate-900 hover:bg-slate-100 shrink-0"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="mt-4 space-y-2.5">
          {LANGUAGE_OPTIONS.map((opt) => {
            const active = opt.code === language;
            return (
              <button
                key={opt.code}
                type="button"
                onClick={() => {
                  onSelectLanguage(opt.code);
                  onClose();
                }}
                className={`w-full min-h-[60px] px-4 py-3 rounded-2xl border-2 flex items-center justify-between text-left transition-colors ${
                  active
                    ? 'bg-[#0B2545] border-[#0B2545] text-white'
                    : 'bg-white border-slate-300 text-slate-950 hover:bg-slate-50'
                }`}
              >
                <div>
                  <div className="text-lg font-extrabold leading-tight">{opt.nativeName}</div>
                  <div
                    className={`text-sm font-medium mt-0.5 ${
                      active ? 'text-slate-200' : 'text-slate-600'
                    }`}
                  >
                    {opt.englishName}
                  </div>
                </div>
                {active ? (
                  <span className="w-9 h-9 rounded-full bg-white text-[#0B2545] flex items-center justify-center shrink-0">
                    <Check className="w-5 h-5 stroke-[3]" />
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
