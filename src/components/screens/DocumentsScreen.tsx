import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  FileUp,
  Trash2,
  Upload,
} from 'lucide-react';
import { DOCUMENT_TEMPLATES, SCHEMES } from '../../data/schemes';
import { t, UIStrings } from '../../data/translations';
import { Language, UploadedDocument } from '../../types/scheme';

interface DocumentsScreenProps {
  ui: UIStrings;
  language: Language;
  textLarge: boolean;
  selectedSchemeId: string | null;
  onSelectSchemeId: (id: string) => void;
  uploadedDocs: Record<string, UploadedDocument>;
  onOpenUploadSheet: (docId: string) => void;
  onRemoveDoc: (docId: string) => void;
  onSubmitApplication: () => void;
  onGoToEligibility: () => void;
}

export function DocumentsScreen({
  ui,
  language,
  textLarge,
  selectedSchemeId,
  onSelectSchemeId,
  uploadedDocs,
  onOpenUploadSheet,
  onRemoveDoc,
  onSubmitApplication,
  onGoToEligibility,
}: DocumentsScreenProps) {
  const scheme = SCHEMES.find((s) => s.id === selectedSchemeId) || null;
  const titleSize = textLarge ? 'text-[24px]' : 'text-[21px]';

  if (!scheme) {
    return (
      <div className="px-4 py-6 space-y-5">
        <div className="rounded-2xl bg-white border-2 border-slate-300 p-5 space-y-3">
          <h1 className={`${titleSize} font-extrabold text-slate-950`}>
            {ui.chooseSchemeFirstTitle}
          </h1>
          <p className="text-base text-slate-800 leading-relaxed">{ui.chooseSchemeFirstBody}</p>
          <button
            type="button"
            onClick={onGoToEligibility}
            className="w-full min-h-[54px] px-4 rounded-xl bg-[#0B2545] text-white font-extrabold text-base flex items-center justify-center gap-2"
          >
            <span>{ui.goToCheckCta}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-2.5">
          <p className="text-sm font-extrabold text-slate-800">{ui.popularSchemesHeading}</p>
          {SCHEMES.slice(0, 3).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectSchemeId(item.id)}
              className="w-full min-h-[60px] p-3.5 rounded-2xl bg-white border-2 border-slate-300 text-left flex items-center justify-between gap-3 hover:bg-slate-50"
            >
              <div>
                <div className="text-base font-extrabold text-slate-950">
                  {t(item.name, language)}
                </div>
                <div className="text-xs font-semibold font-mono-tabular text-[#0F5132] mt-0.5">
                  {t(item.benefitAmount, language)}
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-slate-900 shrink-0" />
            </button>
          ))}
        </div>
      </div>
    );
  }

  const requiredIds = scheme.requiredDocs;
  const readyCount = requiredIds.filter((id) => uploadedDocs[id]?.status === 'uploaded').length;
  const allUploaded = readyCount === requiredIds.length;
  const pct = Math.round((readyCount / requiredIds.length) * 100);

  return (
    <div className="px-4 py-4 space-y-5 pb-8">
      {/* Active Scheme Context */}
      <div className="rounded-2xl bg-[#0B2545] text-white p-4 space-y-1.5">
        <div className="text-xs font-semibold text-amber-200">
          {t(scheme.department, language)}
        </div>
        <h1 className="text-lg font-extrabold leading-snug">{t(scheme.name, language)}</h1>
        <p className="text-sm font-bold font-mono-tabular text-emerald-200">
          {t(scheme.benefitAmount, language)}
        </p>
      </div>

      {/* Checklist Header + Progress */}
      <div className="space-y-2">
        <h2 className={`${titleSize} font-extrabold text-slate-950 leading-snug`}>
          {ui.docsScreenTitle}
        </h2>
        <p className="text-sm text-slate-800 leading-snug">{ui.docsScreenSubhead}</p>

        <div className="pt-1 space-y-1.5">
          <div className="flex items-center justify-between text-sm font-extrabold text-slate-900">
            <span>{ui.docsProgressLabel}</span>
            <span className="font-mono-tabular text-[#0F5132]">
              {readyCount} / {requiredIds.length}
            </span>
          </div>
          <div className="h-3 w-full rounded-full bg-slate-200 overflow-hidden">
            <div
              className="h-full bg-[#0F5132] transition-all duration-200"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Document Checklist Rows */}
      <div className="space-y-3">
        {requiredIds.map((docId) => {
          const template = DOCUMENT_TEMPLATES[docId];
          if (!template) return null;
          const uploaded = uploadedDocs[docId];
          const isUploaded = uploaded?.status === 'uploaded';
          const isAttention = uploaded?.status === 'action_required';

          return (
            <div
              key={docId}
              className={`rounded-2xl border-2 p-4 space-y-3 ${
                isUploaded
                  ? 'bg-[#F0FDF4] border-[#0F5132]'
                  : isAttention
                    ? 'bg-[#FFF7ED] border-[#C2410C]'
                    : 'bg-white border-slate-400'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold">
                    {isUploaded ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-[#0F5132] shrink-0" />
                        <span className="text-[#0F5132]">{ui.docsUploadedWord}</span>
                      </>
                    ) : isAttention ? (
                      <>
                        <AlertTriangle className="w-4 h-4 text-[#C2410C] shrink-0" />
                        <span className="text-[#C2410C]">{ui.docsAttentionWord}</span>
                      </>
                    ) : (
                      <>
                        <FileUp className="w-4 h-4 text-slate-700 shrink-0" />
                        <span className="text-slate-700">{ui.docsPendingWord}</span>
                      </>
                    )}
                  </div>
                  <h3 className="text-base font-extrabold text-slate-950 leading-snug">
                    {t(template.name, language)}
                  </h3>
                  <p className="text-sm text-slate-700 leading-snug">
                    {t(template.hint, language)}
                  </p>
                </div>
              </div>

              {uploaded ? (
                <div className="flex items-center gap-3 pt-2 border-t border-slate-200">
                  <img
                    src={uploaded.previewDataUrl}
                    alt={t(template.name, language)}
                    referrerPolicy="no-referrer"
                    className="w-16 h-12 rounded-lg object-cover border border-slate-300 bg-white shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-bold text-slate-900 truncate">
                      {uploaded.fileName}
                    </div>
                    <div className="text-xs font-mono-tabular text-slate-600">
                      {uploaded.fileSize} · {uploaded.uploadedAt}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveDoc(docId)}
                    aria-label={ui.removeDoc}
                    className="min-h-[44px] min-w-[44px] rounded-xl border border-slate-300 bg-white text-slate-800 flex items-center justify-center hover:bg-slate-100 shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ) : null}

              <button
                type="button"
                onClick={() => onOpenUploadSheet(docId)}
                className={`w-full min-h-[48px] px-4 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2 ${
                  isUploaded
                    ? 'bg-white border-2 border-[#0F5132] text-[#0F5132] hover:bg-emerald-50'
                    : 'bg-[#0B2545] text-white hover:bg-[#143763]'
                }`}
              >
                <Upload className="w-4 h-4" />
                <span>{isUploaded ? ui.tapToReplace : ui.tapToUpload}</span>
              </button>
            </div>
          );
        })}
      </div>

      {/* Submit Action */}
      <div className="pt-2 space-y-2">
        <button
          type="button"
          disabled={!allUploaded}
          onClick={onSubmitApplication}
          className={`w-full min-h-[56px] px-5 rounded-xl font-extrabold text-lg flex items-center justify-center gap-2 transition-colors ${
            allUploaded
              ? 'bg-[#0F5132] hover:bg-[#0c4128] text-white'
              : 'bg-slate-300 text-slate-600 cursor-not-allowed'
          }`}
        >
          <span>{ui.submitApplicationCta}</span>
          <ArrowRight className="w-5 h-5" />
        </button>
        {!allUploaded ? (
          <p className="text-xs font-semibold text-slate-700 text-center">
            {ui.submitIncompleteHint}
          </p>
        ) : null}
      </div>
    </div>
  );
}
