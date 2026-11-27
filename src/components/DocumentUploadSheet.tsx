import { Camera, FileImage, Sparkles, X } from 'lucide-react';
import { ChangeEvent, useRef, useState } from 'react';
import { DOCUMENT_TEMPLATES, generateSampleDocDataUrl } from '../data/schemes';
import { t, UIStrings } from '../data/translations';
import { Language, UploadedDocument } from '../types/scheme';

interface DocumentUploadSheetProps {
  docId: string | null;
  onClose: () => void;
  onUploadComplete: (doc: UploadedDocument) => void;
  language: Language;
  ui: UIStrings;
}

export function DocumentUploadSheet({
  docId,
  onClose,
  onUploadComplete,
  language,
  ui,
}: DocumentUploadSheetProps) {
  const [cameraMode, setCameraMode] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  if (!docId) return null;

  const template = DOCUMENT_TEMPLATES[docId];
  if (!template) return null;

  const docTitle = t(template.name, language);

  const handleCameraCapture = () => {
    const preview = generateSampleDocDataUrl(
      docTitle.slice(0, 22),
      template.sampleCode,
      '#0F5132',
      false
    );
    onUploadComplete({
      docId,
      status: 'uploaded',
      fileName: `${docId}_camera_photo.jpg`,
      fileSize: '465 KB',
      previewDataUrl: preview,
      uploadedAt: '27 Nov 2026',
    });
    setCameraMode(false);
    onClose();
  };

  const handleSampleAttach = () => {
    const preview = generateSampleDocDataUrl(
      docTitle.slice(0, 22),
      template.sampleCode,
      '#0B2545',
      false
    );
    onUploadComplete({
      docId,
      status: 'uploaded',
      fileName: `${docId}_sample.jpg`,
      fileSize: '390 KB',
      previewDataUrl: preview,
      uploadedAt: '27 Nov 2026',
    });
    setCameraMode(false);
    onClose();
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const kb = Math.max(12, Math.round(file.size / 1024));
    const formattedSize = kb > 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${kb} KB`;

    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () => {
        const result =
          typeof reader.result === 'string'
            ? reader.result
            : generateSampleDocDataUrl(file.name.slice(0, 20), formattedSize, '#0B2545');
        onUploadComplete({
          docId,
          status: 'uploaded',
          fileName: file.name,
          fileSize: formattedSize,
          previewDataUrl: result,
          uploadedAt: '27 Nov 2026',
        });
        onClose();
      };
      reader.readAsDataURL(file);
    } else {
      const preview = generateSampleDocDataUrl(
        file.name.slice(0, 22),
        `PDF · ${formattedSize}`,
        '#0B2545'
      );
      onUploadComplete({
        docId,
        status: 'uploaded',
        fileName: file.name,
        fileSize: formattedSize,
        previewDataUrl: preview,
        uploadedAt: '27 Nov 2026',
      });
      onClose();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="upload-sheet-title"
      className="absolute inset-0 z-50 bg-slate-950/65 flex items-end"
      onClick={() => {
        setCameraMode(false);
        onClose();
      }}
    >
      <div
        className="w-full bg-white rounded-t-3xl border-t-2 border-slate-300 p-5 pb-6 max-h-[90%] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-12 h-1.5 bg-slate-300 rounded-full mx-auto mb-4" />

        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-bold text-[#C2410C]">{docTitle}</p>
            <h2 id="upload-sheet-title" className="text-xl font-extrabold text-slate-950 mt-0.5">
              {cameraMode ? ui.cameraCaptureTitle : ui.uploadSheetTitle}
            </h2>
            <p className="text-sm text-slate-700 mt-1 leading-snug">
              {cameraMode ? ui.cameraFrameHint : ui.uploadSheetHint}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setCameraMode(false);
              onClose();
            }}
            aria-label={ui.cancelBtn}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border-2 border-slate-300 text-slate-900 hover:bg-slate-100 shrink-0"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {cameraMode ? (
          <div className="mt-4 space-y-4">
            <div className="rounded-2xl bg-slate-900 p-4 border-2 border-slate-800">
              <div className="border-2 border-dashed border-amber-300 rounded-xl p-4 bg-slate-800/70 flex flex-col items-center justify-center text-center min-h-[170px]">
                <div className="w-full max-w-[220px] rounded-lg bg-white p-3 text-left shadow-sm">
                  <div className="text-xs font-extrabold text-[#0B2545] truncate">
                    {docTitle}
                  </div>
                  <div className="mt-2 h-2.5 w-3/4 bg-slate-300 rounded" />
                  <div className="mt-1.5 h-2.5 w-1/2 bg-slate-200 rounded" />
                  <div className="mt-3 text-xs font-mono-tabular font-bold text-slate-900">
                    {template.sampleCode}
                  </div>
                </div>
                <p className="text-xs font-semibold text-amber-200 mt-3">
                  {ui.cameraFrameHint}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setCameraMode(false)}
                className="min-h-[52px] px-4 rounded-xl border-2 border-slate-400 text-slate-950 font-bold text-base hover:bg-slate-100"
              >
                {ui.cancelBtn}
              </button>
              <button
                type="button"
                onClick={handleCameraCapture}
                className="min-h-[52px] px-4 rounded-xl bg-[#0F5132] text-white font-bold text-base flex items-center justify-center gap-2 hover:bg-[#0c4128]"
              >
                <Camera className="w-5 h-5" />
                <span>{ui.snapPhotoBtn}</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            <button
              type="button"
              onClick={() => setCameraMode(true)}
              className="w-full min-h-[68px] p-4 rounded-2xl bg-[#0B2545] text-white flex items-center gap-3.5 text-left hover:bg-[#143763]"
            >
              <span className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                <Camera className="w-6 h-6" />
              </span>
              <div className="min-w-0">
                <div className="text-base font-extrabold leading-tight">{ui.takePhotoOption}</div>
                <div className="text-sm text-slate-200 mt-0.5 leading-snug">{ui.takePhotoDesc}</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-full min-h-[68px] p-4 rounded-2xl bg-white border-2 border-slate-900 text-slate-950 flex items-center gap-3.5 text-left hover:bg-slate-50"
            >
              <span className="w-11 h-11 rounded-xl bg-slate-100 border border-slate-300 flex items-center justify-center shrink-0">
                <FileImage className="w-6 h-6 text-[#0B2545]" />
              </span>
              <div className="min-w-0">
                <div className="text-base font-extrabold leading-tight">{ui.chooseFileOption}</div>
                <div className="text-sm text-slate-700 mt-0.5 leading-snug">{ui.chooseFileDesc}</div>
              </div>
            </button>

            <button
              type="button"
              onClick={handleSampleAttach}
              className="w-full min-h-[64px] p-4 rounded-2xl bg-[#FFF7ED] border-2 border-[#C2410C] text-slate-950 flex items-center gap-3.5 text-left hover:bg-[#FFEDD5]"
            >
              <span className="w-11 h-11 rounded-xl bg-[#C2410C] text-white flex items-center justify-center shrink-0">
                <Sparkles className="w-6 h-6" />
              </span>
              <div className="min-w-0">
                <div className="text-base font-extrabold leading-tight">{ui.useSampleOption}</div>
                <div className="text-sm text-slate-800 mt-0.5 leading-snug">{ui.useSampleDesc}</div>
              </div>
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,.pdf"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>
        )}
      </div>
    </div>
  );
}
