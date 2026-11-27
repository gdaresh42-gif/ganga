import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  FileText,
  ShieldCheck,
} from 'lucide-react';
import { SCHEMES } from '../../data/schemes';
import { LANGUAGE_OPTIONS, t, UIStrings } from '../../data/translations';
import { ApplicationRecord, Language, ScreenId } from '../../types/scheme';

interface HomeScreenProps {
  ui: UIStrings;
  language: Language;
  textLarge: boolean;
  onSelectLanguage: (lang: Language) => void;
  onStartEligibility: () => void;
  onOpenSchemeDocs: (schemeId: string) => void;
  onOpenApplication: (referenceId: string) => void;
  onNavigate: (screen: ScreenId) => void;
  applications: ApplicationRecord[];
}

export function HomeScreen({
  ui,
  language,
  textLarge,
  onSelectLanguage,
  onStartEligibility,
  onOpenSchemeDocs,
  onOpenApplication,
  onNavigate,
  applications,
}: HomeScreenProps) {
  const headingSize = textLarge ? 'text-[26px]' : 'text-[23px]';
  const bodySize = textLarge ? 'text-[18px]' : 'text-[16px]';

  return (
    <div className="px-4 py-4 space-y-6 pb-8">
      {/* Immediate Native-Script Language Switcher */}
      <section aria-label={ui.chooseLanguageTitle} className="space-y-2">
        <p className="text-sm font-bold text-slate-800">{ui.chooseLanguageTitle}</p>
        <div className="grid grid-cols-3 gap-2">
          {LANGUAGE_OPTIONS.map((opt) => {
            const active = opt.code === language;
            return (
              <button
                key={opt.code}
                type="button"
                onClick={() => onSelectLanguage(opt.code)}
                className={`min-h-[48px] px-2.5 py-2 rounded-xl border-2 text-center transition-colors ${
                  active
                    ? 'bg-[#0B2545] border-[#0B2545] text-white'
                    : 'bg-white border-slate-300 text-slate-950 hover:bg-slate-50'
                }`}
              >
                <span className="block text-base font-extrabold leading-tight whitespace-nowrap">
                  {opt.nativeName}
                </span>
                <span
                  className={`block text-[11px] font-semibold mt-0.5 ${
                    active ? 'text-slate-200' : 'text-slate-600'
                  }`}
                >
                  {opt.englishName}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Primary Hero Card */}
      <section className="rounded-2xl bg-[#0B2545] text-white p-5 space-y-4">
        <p className="text-sm font-semibold text-amber-200">{ui.homeGreeting}</p>
        <h1 className={`${headingSize} font-extrabold leading-tight text-balance`}>
          {ui.homeHeadline}
        </h1>
        <p className={`${bodySize} text-slate-100 leading-relaxed`}>{ui.homeSubhead}</p>

        <div className="pt-1 space-y-2">
          <button
            type="button"
            onClick={onStartEligibility}
            className="w-full min-h-[56px] px-5 py-3.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-extrabold text-lg flex items-center justify-between gap-3 active:scale-[0.99] transition-transform"
          >
            <span>{ui.startEligibilityCta}</span>
            <ArrowRight className="w-6 h-6 shrink-0" />
          </button>
          <p className="text-xs font-semibold text-slate-200 text-center">
            {ui.startEligibilityHint}
          </p>
        </div>
      </section>

      {/* Active Applications Summary */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-extrabold text-slate-950">{ui.activeAppsHeading}</h2>
          <button
            type="button"
            onClick={() => onNavigate('status')}
            className="min-h-[44px] px-2 text-sm font-extrabold text-[#0B2545] underline underline-offset-4 whitespace-nowrap"
          >
            {ui.viewAllApps}
          </button>
        </div>

        <div className="space-y-2.5">
          {applications.slice(0, 2).map((app) => {
            const scheme = SCHEMES.find((s) => s.id === app.schemeId);
            if (!scheme) return null;
            const isAction = app.overallStatus === 'action_required';
            const isApproved = app.overallStatus === 'approved';

            return (
              <button
                key={app.referenceId}
                type="button"
                onClick={() => onOpenApplication(app.referenceId)}
                className={`w-full min-h-[72px] p-4 rounded-2xl border-2 text-left flex items-center justify-between gap-3 transition-colors ${
                  isAction
                    ? 'bg-[#FFF7ED] border-[#C2410C] hover:bg-[#FFEDD5]'
                    : 'bg-white border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-1.5 text-sm font-extrabold">
                    {isAction ? (
                      <>
                        <AlertCircle className="w-4 h-4 text-[#C2410C] shrink-0" />
                        <span className="text-[#9A3412]">{ui.actionNeededLabel}</span>
                      </>
                    ) : isApproved ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-[#0F5132] shrink-0" />
                        <span className="text-[#0F5132]">{ui.approvedLabel}</span>
                      </>
                    ) : (
                      <>
                        <Clock className="w-4 h-4 text-[#0B2545] shrink-0" />
                        <span className="text-[#0B2545]">{ui.inReviewLabel}</span>
                      </>
                    )}
                    <span aria-hidden="true" className="text-slate-400">
                      ·
                    </span>
                    <span className="font-mono-tabular text-xs font-semibold text-slate-700">
                      {app.referenceId}
                    </span>
                  </div>

                  <div className="text-base font-extrabold text-slate-950 leading-snug">
                    {t(scheme.name, language)}
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-slate-900 shrink-0" />
              </button>
            );
          })}
        </div>
      </section>

      {/* Popular Schemes */}
      <section className="space-y-3">
        <h2 className="text-lg font-extrabold text-slate-950">{ui.popularSchemesHeading}</h2>
        <div className="space-y-3">
          {SCHEMES.slice(0, 3).map((scheme) => (
            <div
              key={scheme.id}
              className="rounded-2xl bg-white border-2 border-slate-300 p-4 space-y-2.5"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-base font-extrabold text-slate-950 leading-snug">
                  {t(scheme.name, language)}
                </h3>
                <ShieldCheck className="w-5 h-5 text-[#0F5132] shrink-0 mt-0.5" />
              </div>
              <p className="text-sm font-bold font-mono-tabular text-[#0F5132]">
                {t(scheme.benefitAmount, language)}
              </p>
              <p className={`${bodySize} text-slate-800 leading-snug`}>
                {t(scheme.shortDescription, language)}
              </p>
              <div className="pt-1 flex items-center justify-between gap-3 border-t border-slate-200">
                <span className="text-xs font-semibold text-slate-700 truncate">
                  {t(scheme.department, language)}
                </span>
                <button
                  type="button"
                  onClick={() => onOpenSchemeDocs(scheme.id)}
                  className="min-h-[44px] px-3.5 rounded-xl bg-slate-900 text-white text-sm font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 hover:bg-slate-800"
                >
                  <FileText className="w-4 h-4" />
                  <span>{ui.applyDirectly}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Transparent Demo Marker */}
      <p className="text-xs font-semibold text-slate-600 text-center pt-2">
        {ui.syntheticNote}
      </p>
    </div>
  );
}
