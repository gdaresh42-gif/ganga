import {
  CheckCircle2,
  ClipboardCheck,
  FileUp,
  Home,
  RotateCcw,
  SearchCheck,
  Type,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { LANGUAGE_OPTIONS } from '../data/translations';
import { Language, ScreenId } from '../types/scheme';

interface DesktopCompanionProps {
  activeScreen: ScreenId;
  eligibilityStep: number;
  language: Language;
  textLarge: boolean;
  isSpeaking: boolean;
  onJumpToScreen: (screen: ScreenId, stepOverride?: number) => void;
  onSelectLanguage: (lang: Language) => void;
  onToggleTextSize: () => void;
  onToggleSpeak: () => void;
  onResetDemo: () => void;
}

export function DesktopCompanion({
  activeScreen,
  eligibilityStep,
  language,
  textLarge,
  isSpeaking,
  onJumpToScreen,
  onSelectLanguage,
  onToggleTextSize,
  onToggleSpeak,
  onResetDemo,
}: DesktopCompanionProps) {
  const screenLinks: Array<{
    id: ScreenId;
    stepOverride?: number;
    num: string;
    title: string;
    desc: string;
    icon: typeof Home;
    isCurrent: boolean;
  }> = [
    {
      id: 'home',
      num: '01',
      title: 'Language Switch & Home',
      desc: 'Native-script selector and plain-language entry.',
      icon: Home,
      isCurrent: activeScreen === 'home',
    },
    {
      id: 'eligibility',
      stepOverride: 1,
      num: '02',
      title: 'Eligibility Check (Q&A + Matches)',
      desc: '4 single-question cards leading to matched schemes.',
      icon: SearchCheck,
      isCurrent: activeScreen === 'eligibility' && eligibilityStep <= 4,
    },
    {
      id: 'eligibility',
      stepOverride: 5,
      num: '03',
      title: 'Matched Schemes Results',
      desc: 'Category filters and plain-language qualification reasons.',
      icon: CheckCircle2,
      isCurrent: activeScreen === 'eligibility' && eligibilityStep === 5,
    },
    {
      id: 'documents',
      num: '04',
      title: 'Document Upload Checklist',
      desc: 'Camera simulation, file picker, and 1-tap sample attach.',
      icon: FileUp,
      isCurrent: activeScreen === 'documents',
    },
    {
      id: 'status',
      num: '05',
      title: 'Application Status & Recovery',
      desc: 'Milestone timeline with blurry-doc re-upload flow.',
      icon: ClipboardCheck,
      isCurrent: activeScreen === 'status',
    },
  ];

  return (
    <aside className="hidden lg:flex flex-col justify-between max-w-xl w-full text-slate-100 space-y-6 py-2">
      <div className="space-y-6">
        {/* Title & Context */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-amber-300 tracking-wide">
            DS-02 · Government Schemes in Your Language
          </p>
          <h1 className="text-3xl font-extrabold tracking-tight text-white text-balance">
            JanSahay Interactive Mobile Prototype
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            High-contrast, senior-friendly citizen flow replacing long English PDFs with guided
            native-script cards across Hindi, Tamil, Bengali, Marathi, and English.
          </p>
        </div>

        {/* Accessibility & Language Quick Controls */}
        <div className="rounded-2xl bg-slate-900/90 border border-slate-700/80 p-4 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-300">Active Language</span>
            <span className="text-xs font-mono-tabular text-slate-400">
              Instant mid-flow switch
            </span>
          </div>

          <div className="grid grid-cols-5 gap-1.5">
            {LANGUAGE_OPTIONS.map((opt) => {
              const active = opt.code === language;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => onSelectLanguage(opt.code)}
                  className={`min-h-[44px] px-2 py-1.5 rounded-xl border text-center transition-colors ${
                    active
                      ? 'bg-[#EA580C] border-[#EA580C] text-white font-extrabold'
                      : 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700 font-semibold'
                  }`}
                >
                  <span className="block text-sm leading-tight">{opt.nativeName}</span>
                  <span className="block text-[10px] opacity-80">{opt.englishName}</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-3 gap-2 pt-1">
            <button
              type="button"
              onClick={onToggleTextSize}
              className={`min-h-[44px] px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-colors ${
                textLarge
                  ? 'bg-white text-slate-950 border-white'
                  : 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700'
              }`}
            >
              <Type className="w-4 h-4 shrink-0" />
              <span>{textLarge ? 'Text: Extra Large' : 'Text: Large'}</span>
            </button>

            <button
              type="button"
              onClick={onToggleSpeak}
              className={`min-h-[44px] px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-colors ${
                isSpeaking
                  ? 'bg-[#EA580C] text-white border-[#EA580C]'
                  : 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700'
              }`}
            >
              {isSpeaking ? (
                <VolumeX className="w-4 h-4 shrink-0" />
              ) : (
                <Volume2 className="w-4 h-4 shrink-0" />
              )}
              <span>{isSpeaking ? 'Stop Audio' : 'Read Aloud'}</span>
            </button>

            <button
              type="button"
              onClick={onResetDemo}
              className="min-h-[44px] px-3 rounded-xl border border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
            >
              <RotateCcw className="w-4 h-4 shrink-0" />
              <span>Reset Demo</span>
            </button>
          </div>
        </div>

        {/* Screen Quick-Jump Navigator */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs font-bold text-slate-300">
            <span>Screen Flow Navigator</span>
            <span className="text-slate-400">Click to inspect or interact inside phone</span>
          </div>

          <div className="space-y-2">
            {screenLinks.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={`${item.id}-${item.num}`}
                  type="button"
                  onClick={() => onJumpToScreen(item.id, item.stepOverride)}
                  className={`w-full min-h-[54px] px-3.5 py-2.5 rounded-xl border text-left flex items-center gap-3 transition-colors ${
                    item.isCurrent
                      ? 'bg-slate-800 border-amber-400 text-white'
                      : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:bg-slate-800/70 hover:text-white'
                  }`}
                >
                  <span className="font-mono-tabular text-xs font-bold text-amber-300 shrink-0">
                    {item.num}
                  </span>
                  <Icon className="w-4 h-4 shrink-0 text-slate-300" />
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-bold leading-tight">{item.title}</div>
                    <div className="text-xs text-slate-400 truncate mt-0.5">{item.desc}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Compact One-Page Case Study Summary */}
        <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-4 space-y-2 text-xs text-slate-300 leading-relaxed">
          <h2 className="text-sm font-extrabold text-white">One-Page Case Study Notes</h2>
          <p>
            <strong className="text-slate-100">Problem & Audience:</strong> First-time smartphone
            users and senior citizens abandon welfare portals due to dense English terminology and
            opaque post-submission status.
          </p>
          <p>
            <strong className="text-slate-100">Key UX Decisions:</strong> Persistent native-script
            language switch without losing progress · One-question-per-card eligibility with ≥52px
            hitboxes · Hybrid upload checklist with blurry-document recovery right inside the
            status timeline · High-contrast AAA ink (`#111827` on `#FAFAF7`) + audio read-aloud.
          </p>
        </div>
      </div>
    </aside>
  );
}
