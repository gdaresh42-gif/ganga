import { ArrowLeft, ArrowRight, Check, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { SCHEMES } from '../../data/schemes';
import { t, UIStrings } from '../../data/translations';
import {
  AgeGroupOption,
  AreaOption,
  EligibilityAnswers,
  IncomeBandOption,
  Language,
  OccupationOption,
  SchemeCategory,
} from '../../types/scheme';

interface EligibilityScreenProps {
  ui: UIStrings;
  language: Language;
  textLarge: boolean;
  step: number; // 1..4 for questions, 5 for results
  answers: EligibilityAnswers;
  onUpdateAnswers: (next: EligibilityAnswers) => void;
  onChangeStep: (step: number) => void;
  onApplyScheme: (schemeId: string) => void;
}

export function EligibilityScreen({
  ui,
  language,
  textLarge,
  step,
  answers,
  onUpdateAnswers,
  onChangeStep,
  onApplyScheme,
}: EligibilityScreenProps) {
  const [categoryFilter, setCategoryFilter] = useState<SchemeCategory>('all');

  const questionSize = textLarge ? 'text-[25px]' : 'text-[22px]';
  const optionSize = textLarge ? 'text-[18px]' : 'text-[17px]';

  if (step === 5) {
    const matched = SCHEMES.map((scheme) => ({
      scheme,
      match: scheme.matchScore(answers),
    })).filter((entry) => entry.match.eligible);

    // Ensure citizens always see helpful schemes even if a rare combo matches few
    const baseList =
      matched.length > 0
        ? matched
        : SCHEMES.slice(0, 2).map((scheme) => ({
            scheme,
            match: { eligible: true, reasonKey: 'general' as const },
          }));

    const filteredList =
      categoryFilter === 'all'
        ? baseList
        : baseList.filter((item) => item.scheme.category === categoryFilter);

    const reasonTextMap = {
      senior: ui.reasonSenior,
      farmer: ui.reasonFarmer,
      income: ui.reasonIncome,
      general: ui.reasonGeneral,
    };

    const categories: Array<{ id: SchemeCategory; label: string }> = [
      { id: 'all', label: ui.catAll },
      { id: 'pension', label: ui.catPension },
      { id: 'health', label: ui.catHealth },
      { id: 'farming', label: ui.catFarming },
      { id: 'housing', label: ui.catHousing },
    ];

    return (
      <div className="px-4 py-4 space-y-4 pb-8">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h1 className={`${questionSize} font-extrabold text-slate-950 leading-tight`}>
              {ui.resultsHeadline}
            </h1>
            <p className="text-sm font-medium text-slate-700 mt-1">{ui.resultsSubhead}</p>
          </div>
          <button
            type="button"
            onClick={() => onChangeStep(1)}
            className="min-h-[44px] px-3 rounded-xl border-2 border-slate-300 text-sm font-bold text-slate-900 flex items-center gap-1.5 whitespace-nowrap shrink-0 hover:bg-slate-100"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{ui.editAnswers}</span>
          </button>
        </div>

        {/* Category filter tabs */}
        <div
          role="tablist"
          aria-label="Scheme categories"
          className="flex items-center gap-1.5 overflow-x-auto pb-1"
        >
          {categories.map((cat) => {
            const active = categoryFilter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategoryFilter(cat.id)}
                className={`min-h-[44px] px-3.5 rounded-xl text-sm font-bold whitespace-nowrap shrink-0 border-2 transition-colors ${
                  active
                    ? 'bg-[#0B2545] border-[#0B2545] text-white'
                    : 'bg-white border-slate-300 text-slate-900 hover:bg-slate-50'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {filteredList.length === 0 ? (
          <div className="rounded-2xl bg-white border-2 border-slate-300 p-6 text-center space-y-3">
            <p className="text-base font-bold text-slate-900">{ui.noSchemesMatch}</p>
            <button
              type="button"
              onClick={() => setCategoryFilter('all')}
              className="min-h-[48px] px-4 rounded-xl bg-[#0B2545] text-white text-sm font-bold"
            >
              {ui.resetFilters}
            </button>
          </div>
        ) : (
          <div className="space-y-3.5">
            {filteredList.map(({ scheme, match }) => (
              <article
                key={scheme.id}
                className="rounded-2xl bg-white border-2 border-slate-900 p-4 space-y-3"
              >
                <div className="space-y-1">
                  <div className="text-xs font-bold text-slate-600">
                    {t(scheme.department, language)}
                  </div>
                  <h2 className="text-lg font-extrabold text-slate-950 leading-snug">
                    {t(scheme.name, language)}
                  </h2>
                  <p className="text-base font-extrabold font-mono-tabular text-[#0F5132]">
                    {t(scheme.benefitAmount, language)}
                  </p>
                </div>

                <p className="text-sm text-slate-800 leading-relaxed">
                  {t(scheme.shortDescription, language)}
                </p>

                <div className="rounded-xl bg-[#ECFDF5] border border-[#0F5132]/30 p-3">
                  <p className="text-xs font-extrabold text-[#0F5132]">{ui.whyYouQualify}</p>
                  <p className="text-sm font-semibold text-slate-900 mt-0.5 leading-snug">
                    {reasonTextMap[match.reasonKey]}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onApplyScheme(scheme.id)}
                  className="w-full min-h-[52px] px-4 rounded-xl bg-[#0B2545] hover:bg-[#143763] text-white font-extrabold text-base flex items-center justify-center gap-2"
                >
                  <span>{ui.applyNowCta}</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </article>
            ))}
          </div>
        )}
      </div>
    );
  }

  // Questions 1..4
  type QuestionOption = {
    value: string;
    label: string;
  };

  let qTitle = '';
  let qHint = '';
  let options: QuestionOption[] = [];
  let selectedValue: string | null = null;
  let onSelect: (val: string) => void = () => {};

  if (step === 1) {
    qTitle = ui.q1Title;
    qHint = ui.q1Hint;
    selectedValue = answers.ageGroup;
    options = [
      { value: '18-35', label: ui.q1Opt1 },
      { value: '36-59', label: ui.q1Opt2 },
      { value: '60+', label: ui.q1Opt3 },
    ];
    onSelect = (val) => onUpdateAnswers({ ...answers, ageGroup: val as AgeGroupOption });
  } else if (step === 2) {
    qTitle = ui.q2Title;
    qHint = ui.q2Hint;
    selectedValue = answers.occupation;
    options = [
      { value: 'farmer', label: ui.q2Opt1 },
      { value: 'worker', label: ui.q2Opt2 },
      { value: 'senior_retired', label: ui.q2Opt3 },
      { value: 'homemaker_other', label: ui.q2Opt4 },
    ];
    onSelect = (val) => onUpdateAnswers({ ...answers, occupation: val as OccupationOption });
  } else if (step === 3) {
    qTitle = ui.q3Title;
    qHint = ui.q3Hint;
    selectedValue = answers.incomeBand;
    options = [
      { value: 'under_1l', label: ui.q3Opt1 },
      { value: '1l_to_2_5l', label: ui.q3Opt2 },
      { value: 'above_2_5l', label: ui.q3Opt3 },
    ];
    onSelect = (val) => onUpdateAnswers({ ...answers, incomeBand: val as IncomeBandOption });
  } else {
    qTitle = ui.q4Title;
    qHint = ui.q4Hint;
    selectedValue = answers.area;
    options = [
      { value: 'rural', label: ui.q4Opt1 },
      { value: 'urban', label: ui.q4Opt2 },
    ];
    onSelect = (val) => onUpdateAnswers({ ...answers, area: val as AreaOption });
  }

  const progressPct = Math.round((step / 4) * 100);

  return (
    <div className="px-4 py-4 flex flex-col justify-between min-h-full gap-6 pb-6">
      <div className="space-y-5">
        {/* Step Progress */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm font-extrabold text-slate-900">
            <span>
              {ui.stepOfPrefix} {step} {ui.stepOfMiddle} 4
            </span>
            <span className="font-mono-tabular text-[#0B2545]">{progressPct}%</span>
          </div>
          <div className="h-3 w-full rounded-full bg-slate-200 overflow-hidden">
            <div
              className="h-full bg-[#0B2545] transition-all duration-200"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Question Prompt */}
        <div className="space-y-1">
          <h1 className={`${questionSize} font-extrabold text-slate-950 leading-snug`}>
            {qTitle}
          </h1>
          <p className="text-sm font-semibold text-slate-700">{qHint}</p>
        </div>

        {/* Large Single-Tap Radio Cards */}
        <div role="radiogroup" aria-label={qTitle} className="space-y-3">
          {options.map((opt) => {
            const checked = selectedValue === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                role="radio"
                aria-checked={checked}
                onClick={() => onSelect(opt.value)}
                className={`w-full min-h-[64px] p-4 rounded-2xl border-2 text-left flex items-center justify-between gap-3 transition-colors ${
                  checked
                    ? 'bg-[#0B2545] border-[#0B2545] text-white'
                    : 'bg-white border-slate-400 text-slate-950 hover:bg-slate-50'
                }`}
              >
                <span className={`${optionSize} font-bold leading-snug`}>{opt.label}</span>
                <span
                  className={`w-8 h-8 rounded-full border-2 flex items-center justify-center shrink-0 ${
                    checked ? 'bg-white border-white text-[#0B2545]' : 'border-slate-500 bg-white'
                  }`}
                >
                  {checked ? <Check className="w-5 h-5 stroke-[3]" /> : null}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Thumb Actions */}
      <div className="grid grid-cols-2 gap-3 pt-2">
        <button
          type="button"
          disabled={step === 1}
          onClick={() => onChangeStep(Math.max(1, step - 1))}
          className={`min-h-[54px] px-4 rounded-xl border-2 font-extrabold text-base flex items-center justify-center gap-2 ${
            step === 1
              ? 'border-slate-200 text-slate-400 cursor-not-allowed bg-slate-50'
              : 'border-slate-900 text-slate-950 bg-white hover:bg-slate-100'
          }`}
        >
          <ArrowLeft className="w-5 h-5" />
          <span>{ui.backButton}</span>
        </button>

        <button
          type="button"
          disabled={!selectedValue}
          onClick={() => onChangeStep(step + 1)}
          className={`min-h-[54px] px-4 rounded-xl font-extrabold text-base flex items-center justify-center gap-2 transition-colors ${
            selectedValue
              ? 'bg-[#EA580C] hover:bg-[#C2410C] text-white'
              : 'bg-slate-300 text-slate-600 cursor-not-allowed'
          }`}
        >
          <span>{step === 4 ? ui.seeResultsButton : ui.nextButton}</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
