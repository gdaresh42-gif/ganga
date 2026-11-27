import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  PhoneCall,
  Upload,
} from 'lucide-react';
import { SCHEMES } from '../../data/schemes';
import { t, UIStrings } from '../../data/translations';
import { ApplicationRecord, Language } from '../../types/scheme';

interface StatusScreenProps {
  ui: UIStrings;
  language: Language;
  textLarge: boolean;
  applications: ApplicationRecord[];
  activeApplicationId: string;
  onSelectApplication: (refId: string) => void;
  onFixDocument: (refId: string, docId: string) => void;
  bannerMessage: string | null;
}

export function StatusScreen({
  ui,
  language,
  textLarge,
  applications,
  activeApplicationId,
  onSelectApplication,
  onFixDocument,
  bannerMessage,
}: StatusScreenProps) {
  const activeApp =
    applications.find((a) => a.referenceId === activeApplicationId) || applications[0];
  const scheme = SCHEMES.find((s) => s.id === activeApp?.schemeId);
  const titleSize = textLarge ? 'text-[24px]' : 'text-[21px]';

  if (!activeApp || !scheme) return null;

  const flaggedDoc = Object.values(activeApp.documents).find(
    (doc) => doc.status === 'action_required'
  );

  return (
    <div className="px-4 py-4 space-y-5 pb-8">
      <div>
        <h1 className={`${titleSize} font-extrabold text-slate-950`}>{ui.statusScreenTitle}</h1>
        <p className="text-sm font-medium text-slate-700 mt-1">{ui.statusScreenSubhead}</p>
      </div>

      {bannerMessage ? (
        <div
          role="status"
          className="rounded-2xl bg-[#ECFDF5] border-2 border-[#0F5132] p-3.5 flex items-start gap-2.5 text-[#0F5132]"
        >
          <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
          <p className="text-sm font-extrabold leading-snug">{bannerMessage}</p>
        </div>
      ) : null}

      {/* Application Switcher Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {applications.map((app) => {
          const isSelected = app.referenceId === activeApp.referenceId;
          const needsAction = app.overallStatus === 'action_required';
          return (
            <button
              key={app.referenceId}
              type="button"
              onClick={() => onSelectApplication(app.referenceId)}
              className={`min-h-[46px] px-3.5 rounded-xl border-2 text-sm font-bold font-mono-tabular whitespace-nowrap shrink-0 flex items-center gap-2 transition-colors ${
                isSelected
                  ? 'bg-[#0B2545] border-[#0B2545] text-white'
                  : 'bg-white border-slate-300 text-slate-900 hover:bg-slate-50'
              }`}
            >
              <span>{app.referenceId}</span>
              {needsAction ? (
                <AlertTriangle
                  className={`w-4 h-4 ${isSelected ? 'text-amber-300' : 'text-[#C2410C]'}`}
                />
              ) : null}
            </button>
          );
        })}
      </div>

      {/* Application Summary Card */}
      <section className="rounded-2xl bg-white border-2 border-slate-900 p-4 space-y-3">
        <div className="flex items-center justify-between gap-2 text-xs font-bold">
          <span className="font-mono-tabular text-slate-700">
            {ui.referenceIdLabel}: {activeApp.referenceId}
          </span>
          <span
            className={`inline-flex items-center gap-1 font-extrabold ${
              activeApp.overallStatus === 'action_required'
                ? 'text-[#C2410C]'
                : activeApp.overallStatus === 'approved'
                  ? 'text-[#0F5132]'
                  : 'text-[#0B2545]'
            }`}
          >
            {activeApp.overallStatus === 'action_required' ? (
              <>
                <AlertTriangle className="w-4 h-4" />
                <span>{ui.actionNeededLabel}</span>
              </>
            ) : activeApp.overallStatus === 'approved' ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>{ui.approvedLabel}</span>
              </>
            ) : (
              <>
                <Clock className="w-4 h-4" />
                <span>{ui.inReviewLabel}</span>
              </>
            )}
          </span>
        </div>

        <h2 className="text-lg font-extrabold text-slate-950 leading-snug">
          {t(scheme.name, language)}
        </h2>

        <div className="text-xs font-semibold text-slate-700 flex flex-wrap items-center gap-x-2 gap-y-1">
          <span>
            {ui.submittedOnLabel}: <strong className="font-mono-tabular">{activeApp.submittedAt}</strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            {ui.officeLabel}: <strong>{t(activeApp.officerOffice, language)}</strong>
          </span>
        </div>
      </section>

      {/* Flagged Document Quick Fix Card */}
      {flaggedDoc ? (
        <section className="rounded-2xl bg-[#FFF7ED] border-2 border-[#C2410C] p-4 space-y-3">
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="w-6 h-6 text-[#C2410C] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h3 className="text-base font-extrabold text-[#9A3412]">
                {ui.fixDocumentAlertTitle}
              </h3>
              <p className="text-sm font-medium text-slate-900 leading-snug">
                {flaggedDoc.issueNote
                  ? t(flaggedDoc.issueNote, language)
                  : ui.fixDocumentAlertBody}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-white rounded-xl p-2.5 border border-[#C2410C]/40">
            <img
              src={flaggedDoc.previewDataUrl}
              alt={flaggedDoc.fileName}
              referrerPolicy="no-referrer"
              className="w-16 h-12 rounded object-cover border border-slate-300 shrink-0"
            />
            <div className="min-w-0">
              <div className="text-sm font-bold text-slate-900 truncate">
                {flaggedDoc.fileName}
              </div>
              <div className="text-xs font-mono-tabular text-slate-600">{flaggedDoc.fileSize}</div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onFixDocument(activeApp.referenceId, flaggedDoc.docId)}
            className="w-full min-h-[52px] px-4 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white font-extrabold text-base flex items-center justify-center gap-2"
          >
            <Upload className="w-5 h-5" />
            <span>{ui.reuploadNow}</span>
          </button>
        </section>
      ) : null}

      {/* Vertical Milestone Timeline */}
      <section className="space-y-3">
        <h3 className="text-lg font-extrabold text-slate-950">{ui.timelineHeading}</h3>
        <div className="rounded-2xl bg-white border-2 border-slate-300 p-4 space-y-4">
          {activeApp.timeline.map((step, index) => {
            const isLast = index === activeApp.timeline.length - 1;
            const isCompleted = step.state === 'completed';
            const isCurrent = step.state === 'current';
            const isAction = step.state === 'action_required';

            return (
              <div key={step.id} className="relative flex items-start gap-3.5">
                {!isLast ? (
                  <div
                    aria-hidden="true"
                    className={`absolute left-[15px] top-9 bottom-[-18px] w-0.5 ${
                      isCompleted ? 'bg-[#0F5132]' : 'bg-slate-300'
                    }`}
                  />
                ) : null}

                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5 border-2 ${
                    isCompleted
                      ? 'bg-[#0F5132] border-[#0F5132] text-white'
                      : isAction
                        ? 'bg-[#C2410C] border-[#C2410C] text-white'
                        : isCurrent
                          ? 'bg-[#0B2545] border-[#0B2545] text-white'
                          : 'bg-slate-100 border-slate-400 text-slate-500'
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="w-5 h-5" />
                  ) : isAction ? (
                    <AlertTriangle className="w-4 h-4" />
                  ) : isCurrent ? (
                    <Clock className="w-4 h-4" />
                  ) : (
                    <span className="text-xs font-mono-tabular font-bold">{index + 1}</span>
                  )}
                </div>

                <div className="min-w-0 flex-1 pb-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <h4 className="text-base font-extrabold text-slate-950 leading-snug">
                      {t(step.label, language)}
                    </h4>
                    <span className="text-xs font-mono-tabular font-semibold text-slate-600 shrink-0">
                      {step.dateText}
                    </span>
                  </div>
                  <p className="text-sm text-slate-700 mt-0.5 leading-snug">
                    {t(step.detail, language)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Citizen Helpline Card */}
      <section className="rounded-2xl bg-slate-100 border-2 border-slate-300 p-4 flex items-start gap-3">
        <span className="w-11 h-11 rounded-xl bg-[#0B2545] text-white flex items-center justify-center shrink-0">
          <PhoneCall className="w-5 h-5" />
        </span>
        <div className="space-y-1">
          <h3 className="text-base font-extrabold text-slate-950">{ui.helplineHeading}</h3>
          <p className="text-sm text-slate-700 leading-snug">{ui.helplineDesc}</p>
          <p className="text-base font-mono-tabular font-extrabold text-[#0B2545]">
            {ui.tollFreeLabel}
          </p>
        </div>
      </section>
    </div>
  );
}
