import { Signal, Wifi } from 'lucide-react';
import { useEffect, useState } from 'react';
import { DesktopCompanion } from './components/DesktopCompanion';
import { DocumentUploadSheet } from './components/DocumentUploadSheet';
import { LanguageSheet } from './components/LanguageSheet';
import { MobileBottomNav } from './components/MobileBottomNav';
import { MobileTopBar } from './components/MobileTopBar';
import { DocumentsScreen } from './components/screens/DocumentsScreen';
import { EligibilityScreen } from './components/screens/EligibilityScreen';
import { HomeScreen } from './components/screens/HomeScreen';
import { StatusScreen } from './components/screens/StatusScreen';
import { INITIAL_APPLICATIONS, SCHEMES } from './data/schemes';
import { t, TRANSLATIONS } from './data/translations';
import {
  ApplicationRecord,
  EligibilityAnswers,
  Language,
  ScreenId,
  UploadedDocument,
} from './types/scheme';
import { speakText, stopSpeaking } from './utils/speech';

const STORAGE_KEY = 'jansahay_prototype_state_v1';

const DEFAULT_ANSWERS: EligibilityAnswers = {
  ageGroup: null,
  occupation: null,
  incomeBand: null,
  area: null,
};

interface PersistedState {
  language: Language;
  textLarge: boolean;
  answers: EligibilityAnswers;
  selectedSchemeId: string | null;
  draftDocsByScheme: Record<string, Record<string, UploadedDocument>>;
  applications: ApplicationRecord[];
}

function loadInitialState(): PersistedState {
  if (typeof window !== 'undefined') {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PersistedState>;
        if (parsed && parsed.language && Array.isArray(parsed.applications)) {
          return {
            language: parsed.language,
            textLarge: Boolean(parsed.textLarge),
            answers: parsed.answers || DEFAULT_ANSWERS,
            selectedSchemeId: parsed.selectedSchemeId || 'old_age_pension',
            draftDocsByScheme: parsed.draftDocsByScheme || {},
            applications:
              parsed.applications.length > 0 ? parsed.applications : INITIAL_APPLICATIONS,
          };
        }
      }
    } catch {
      // Ignore malformed storage
    }
  }
  return {
    language: 'hi',
    textLarge: false,
    answers: DEFAULT_ANSWERS,
    selectedSchemeId: 'old_age_pension',
    draftDocsByScheme: {},
    applications: INITIAL_APPLICATIONS,
  };
}

export default function App() {
  const initial = loadInitialState();

  const [language, setLanguage] = useState<Language>(initial.language);
  const [textLarge, setTextLarge] = useState<boolean>(initial.textLarge);
  const [screen, setScreen] = useState<ScreenId>('home');
  const [eligibilityStep, setEligibilityStep] = useState<number>(1);
  const [answers, setAnswers] = useState<EligibilityAnswers>(initial.answers);
  const [selectedSchemeId, setSelectedSchemeId] = useState<string | null>(
    initial.selectedSchemeId
  );
  const [draftDocsByScheme, setDraftDocsByScheme] = useState<
    Record<string, Record<string, UploadedDocument>>
  >(initial.draftDocsByScheme);
  const [applications, setApplications] = useState<ApplicationRecord[]>(initial.applications);
  const [activeApplicationId, setActiveApplicationId] = useState<string>(
    initial.applications[0]?.referenceId || 'JS-2026-47903'
  );

  const [languageSheetOpen, setLanguageSheetOpen] = useState(false);
  const [uploadTarget, setUploadTarget] = useState<{
    mode: 'draft' | 'fix_application';
    docId: string;
    refId?: string;
  } | null>(null);
  const [statusBanner, setStatusBanner] = useState<string | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const ui = TRANSLATIONS[language];

  useEffect(() => {
    try {
      const payload: PersistedState = {
        language,
        textLarge,
        answers,
        selectedSchemeId,
        draftDocsByScheme,
        applications,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [language, textLarge, answers, selectedSchemeId, draftDocsByScheme, applications]);

  useEffect(() => {
    stopSpeaking();
    setIsSpeaking(false);
  }, [screen, eligibilityStep, language]);

  const actionRequiredCount = applications.filter(
    (app) => app.overallStatus === 'action_required'
  ).length;

  const getActiveScreenSpeech = (): string => {
    if (screen === 'home') {
      return `${ui.homeHeadline}. ${ui.homeSubhead}`;
    }
    if (screen === 'eligibility') {
      if (eligibilityStep === 1) return `${ui.q1Title}. ${ui.q1Opt1}, ${ui.q1Opt2}, ${ui.q1Opt3}`;
      if (eligibilityStep === 2) return `${ui.q2Title}. ${ui.q2Opt1}, ${ui.q2Opt2}, ${ui.q2Opt3}`;
      if (eligibilityStep === 3) return `${ui.q3Title}. ${ui.q3Opt1}, ${ui.q3Opt2}, ${ui.q3Opt3}`;
      if (eligibilityStep === 4) return `${ui.q4Title}. ${ui.q4Opt1}, ${ui.q4Opt2}`;
      return `${ui.resultsHeadline}. ${ui.resultsSubhead}`;
    }
    if (screen === 'documents') {
      return `${ui.docsScreenTitle}. ${ui.docsScreenSubhead}`;
    }
    return `${ui.statusScreenTitle}. ${ui.statusScreenSubhead}`;
  };

  const handleToggleSpeak = () => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
      return;
    }
    const text = getActiveScreenSpeech();
    speakText(
      text,
      language,
      () => setIsSpeaking(true),
      () => setIsSpeaking(false)
    );
  };

  const handleJumpToScreen = (nextScreen: ScreenId, stepOverride?: number) => {
    setStatusBanner(null);
    setScreen(nextScreen);
    if (nextScreen === 'eligibility' && stepOverride) {
      if (stepOverride === 5 && (!answers.ageGroup || !answers.incomeBand)) {
        setAnswers({
          ageGroup: '60+',
          occupation: 'farmer',
          incomeBand: 'under_1l',
          area: 'rural',
        });
      }
      setEligibilityStep(stepOverride);
    }
  };

  const handleUploadComplete = (doc: UploadedDocument) => {
    if (!uploadTarget) return;

    if (uploadTarget.mode === 'draft' && selectedSchemeId) {
      setDraftDocsByScheme((prev) => ({
        ...prev,
        [selectedSchemeId]: {
          ...(prev[selectedSchemeId] || {}),
          [doc.docId]: doc,
        },
      }));
      return;
    }

    if (uploadTarget.mode === 'fix_application' && uploadTarget.refId) {
      setApplications((prev) =>
        prev.map((app) => {
          if (app.referenceId !== uploadTarget.refId) return app;
          return {
            ...app,
            overallStatus: 'in_review',
            documents: {
              ...app.documents,
              [doc.docId]: doc,
            },
            timeline: app.timeline.map((step) => {
              if (step.id === 'doc_check') {
                return {
                  ...step,
                  state: 'completed',
                  dateText: '27 Nov 2026',
                  label: {
                    hi: 'दस्तावेज़ पुनः सत्यापित',
                    ta: 'ஆவணங்கள் மீண்டும் சரிபார்க்கப்பட்டன',
                    bn: 'নথি পুনরায় যাচাই সম্পন্ন',
                    mr: 'कागदपत्रे पुन्हा तपासली',
                    en: 'Documents Re-verified',
                  },
                  detail: {
                    hi: 'नया साफ़ फ़ोटो स्वीकार कर लिया गया',
                    ta: 'புதிய தெளிவான படம் ஏற்கப்பட்டது',
                    bn: 'নতুন স্পষ্ট ছবি গৃহীত হয়েছে',
                    mr: 'नवीन स्पष्ट फोटो स्वीकारला आहे',
                    en: 'Updated clear document accepted for review',
                  },
                };
              }
              if (step.id === 'officer_review') {
                return {
                  ...step,
                  state: 'current',
                  dateText: '27 Nov 2026',
                };
              }
              return step;
            }),
          };
        })
      );
      setStatusBanner(ui.reuploadResolvedToast);
    }
  };

  const handleRemoveDraftDoc = (docId: string) => {
    if (!selectedSchemeId) return;
    setDraftDocsByScheme((prev) => {
      const current = { ...(prev[selectedSchemeId] || {}) };
      delete current[docId];
      return { ...prev, [selectedSchemeId]: current };
    });
  };

  const handleSubmitApplication = () => {
    if (!selectedSchemeId) return;
    const scheme = SCHEMES.find((s) => s.id === selectedSchemeId);
    if (!scheme) return;

    const newRef = `JS-2026-${Math.floor(51000 + Math.random() * 48000)}`;
    const docs = draftDocsByScheme[selectedSchemeId] || {};

    const newApp: ApplicationRecord = {
      referenceId: newRef,
      schemeId: selectedSchemeId,
      submittedAt: '27 Nov 2026',
      overallStatus: 'in_review',
      officerOffice: scheme.department,
      documents: docs,
      timeline: [
        {
          id: 'submitted',
          label: {
            hi: 'आवेदन प्राप्त हुआ',
            ta: 'விண்ணப்பம் பெறப்பட்டது',
            bn: 'আবেদন গৃহীত হয়েছে',
            mr: 'अर्ज प्राप्त झाला',
            en: 'Application Received',
          },
          detail: {
            hi: 'सभी दस्तावेज़ों के साथ पंजीकरण पूरा हुआ',
            ta: 'அனைத்து ஆவணங்களுடன் பதிவு முடிந்தது',
            bn: 'সব নথিসহ নিবন্ধন সম্পন্ন হয়েছে',
            mr: 'सर्व कागदपत्रांसह नोंदणी पूर्ण झाली',
            en: 'Submitted with complete document checklist',
          },
          dateText: '27 Nov 2026',
          state: 'completed',
        },
        {
          id: 'doc_check',
          label: {
            hi: 'दस्तावेज़ जाँच जारी',
            ta: 'ஆவண சரிபார்ப்பு நடைபெறுகிறது',
            bn: 'নথি যাচাই চলছে',
            mr: 'कागदपत्र तपासणी सुरू',
            en: 'Document Verification in Progress',
          },
          detail: {
            hi: 'अधिकारी अपलोड की गई फ़ाइलों की जाँच कर रहे हैं',
            ta: 'பதிவேற்றிய ஆவணங்கள் ஆய்வு செய்யப்படுகின்றன',
            bn: 'আপলোড করা নথি পরীক্ষা করা হচ্ছে',
            mr: 'अपलोड केलेली कागदपत्रे तपासली जात आहेत',
            en: 'Uploaded files are being verified by local desk',
          },
          dateText: '27 Nov 2026',
          state: 'current',
        },
        {
          id: 'officer_review',
          label: {
            hi: 'अधिकारी स्वीकृति',
            ta: 'அதிகாரி ஒப்புதல்',
            bn: 'অফিসার অনুমোদন',
            mr: 'अधिकारी मंजुरी',
            en: 'Officer Approval',
          },
          detail: {
            hi: 'अनुमानित समय: 3 से 5 कार्य दिवस',
            ta: 'மதிப்பிடப்பட்ட நேரம்: 3 முதல் 5 நாட்கள்',
            bn: 'সম্ভাব্য সময়: ৩ থেকে ৫ কর্মদিবস',
            mr: 'अंदाजे कालावधी: ३ ते ५ कामकाजाचे दिवस',
            en: 'Estimated 3–5 working days',
          },
          dateText: 'Upcoming',
          state: 'upcoming',
        },
        {
          id: 'payout',
          label: {
            hi: 'योजना लाभ प्रारंभ',
            ta: 'திட்டப் பயன் தொடக்கம்',
            bn: 'প্রকল্পের সুবিধা প্রদান',
            mr: 'योजनेचा लाभ सुरू',
            en: 'Benefit Disbursal',
          },
          detail: {
            hi: `सहायता: ${t(scheme.benefitAmount, language)}`,
            ta: `உதவி: ${t(scheme.benefitAmount, language)}`,
            bn: `সহায়তা: ${t(scheme.benefitAmount, language)}`,
            mr: `मदत: ${t(scheme.benefitAmount, language)}`,
            en: `Benefit: ${t(scheme.benefitAmount, language)}`,
          },
          dateText: 'Upcoming',
          state: 'upcoming',
        },
      ],
    };

    setApplications((prev) => [newApp, ...prev]);
    setActiveApplicationId(newRef);
    setDraftDocsByScheme((prev) => {
      const next = { ...prev };
      delete next[selectedSchemeId];
      return next;
    });
    setStatusBanner(ui.submittedSuccessBanner);
    setScreen('status');
  };

  const handleResetDemo = () => {
    stopSpeaking();
    setIsSpeaking(false);
    setLanguage('hi');
    setTextLarge(false);
    setAnswers(DEFAULT_ANSWERS);
    setSelectedSchemeId('old_age_pension');
    setDraftDocsByScheme({});
    setApplications(INITIAL_APPLICATIONS);
    setActiveApplicationId('JS-2026-47903');
    setStatusBanner(null);
    setEligibilityStep(1);
    setScreen('home');
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const showBack =
    (screen === 'eligibility' && eligibilityStep > 1) ||
    screen === 'documents' ||
    screen === 'status';

  const handleTopBack = () => {
    if (screen === 'eligibility' && eligibilityStep > 1) {
      setEligibilityStep((s) => Math.max(1, s - 1));
      return;
    }
    setScreen('home');
  };

  const currentSchemeDocs = selectedSchemeId ? draftDocsByScheme[selectedSchemeId] || {} : {};

  return (
    <div className="min-h-screen bg-[#0B1320] flex flex-col lg:flex-row lg:items-center lg:justify-center lg:gap-12 lg:px-8 lg:py-6">
      {/* Interactive Mobile Frame (Full-viewport on mobile, 390px hardware shell on desktop) */}
      <div className="w-full min-h-screen lg:min-h-0 lg:w-[406px] lg:h-[836px] lg:rounded-[48px] lg:bg-slate-950 lg:p-2 lg:shadow-2xl lg:border-[3px] lg:border-slate-700 flex flex-col shrink-0">
        {/* Desktop-only Status Bar inside phone bezel */}
        <div className="hidden lg:flex items-center justify-between px-6 pt-2 pb-1.5 bg-[#FAFAF7] rounded-t-[40px] text-xs font-mono-tabular font-bold text-slate-900 shrink-0">
          <span>10:26</span>
          <div className="w-24 h-4 rounded-full bg-slate-950" aria-hidden="true" />
          <div className="flex items-center gap-1.5">
            <Wifi className="w-3.5 h-3.5" />
            <Signal className="w-3.5 h-3.5" />
            <span>4G</span>
          </div>
        </div>

        {/* Interactive Phone Viewport */}
        <div className="relative flex-1 bg-[#FAFAF7] lg:rounded-b-[40px] flex flex-col overflow-hidden min-h-0">
          <MobileTopBar
            ui={ui}
            language={language}
            showBack={showBack}
            onBack={handleTopBack}
            onOpenLanguageSheet={() => setLanguageSheetOpen(true)}
            isSpeaking={isSpeaking}
            onToggleSpeak={handleToggleSpeak}
          />

          <main className="flex-1 overflow-y-auto phone-scroll">
            {screen === 'home' ? (
              <HomeScreen
                ui={ui}
                language={language}
                textLarge={textLarge}
                onSelectLanguage={setLanguage}
                onStartEligibility={() => {
                  setEligibilityStep(1);
                  setScreen('eligibility');
                }}
                onOpenSchemeDocs={(schemeId) => {
                  setSelectedSchemeId(schemeId);
                  setScreen('documents');
                }}
                onOpenApplication={(refId) => {
                  setActiveApplicationId(refId);
                  setStatusBanner(null);
                  setScreen('status');
                }}
                onNavigate={(next) => {
                  setStatusBanner(null);
                  setScreen(next);
                }}
                applications={applications}
              />
            ) : null}

            {screen === 'eligibility' ? (
              <EligibilityScreen
                ui={ui}
                language={language}
                textLarge={textLarge}
                step={eligibilityStep}
                answers={answers}
                onUpdateAnswers={setAnswers}
                onChangeStep={setEligibilityStep}
                onApplyScheme={(schemeId) => {
                  setSelectedSchemeId(schemeId);
                  setScreen('documents');
                }}
              />
            ) : null}

            {screen === 'documents' ? (
              <DocumentsScreen
                ui={ui}
                language={language}
                textLarge={textLarge}
                selectedSchemeId={selectedSchemeId}
                onSelectSchemeId={setSelectedSchemeId}
                uploadedDocs={currentSchemeDocs}
                onOpenUploadSheet={(docId) => setUploadTarget({ mode: 'draft', docId })}
                onRemoveDoc={handleRemoveDraftDoc}
                onSubmitApplication={handleSubmitApplication}
                onGoToEligibility={() => {
                  setEligibilityStep(1);
                  setScreen('eligibility');
                }}
              />
            ) : null}

            {screen === 'status' ? (
              <StatusScreen
                ui={ui}
                language={language}
                textLarge={textLarge}
                applications={applications}
                activeApplicationId={activeApplicationId}
                onSelectApplication={(refId) => {
                  setStatusBanner(null);
                  setActiveApplicationId(refId);
                }}
                onFixDocument={(refId, docId) =>
                  setUploadTarget({ mode: 'fix_application', refId, docId })
                }
                bannerMessage={statusBanner}
              />
            ) : null}
          </main>

          <MobileBottomNav
            ui={ui}
            activeScreen={screen}
            onSelectScreen={(next) => {
              setStatusBanner(null);
              setScreen(next);
            }}
            actionRequiredCount={actionRequiredCount}
          />

          <LanguageSheet
            open={languageSheetOpen}
            onClose={() => setLanguageSheetOpen(false)}
            language={language}
            onSelectLanguage={setLanguage}
            ui={ui}
          />

          <DocumentUploadSheet
            docId={uploadTarget?.docId || null}
            onClose={() => setUploadTarget(null)}
            onUploadComplete={handleUploadComplete}
            language={language}
            ui={ui}
          />
        </div>
      </div>

      {/* Desktop Companion Workspace */}
      <DesktopCompanion
        activeScreen={screen}
        eligibilityStep={eligibilityStep}
        language={language}
        textLarge={textLarge}
        isSpeaking={isSpeaking}
        onJumpToScreen={handleJumpToScreen}
        onSelectLanguage={setLanguage}
        onToggleTextSize={() => setTextLarge((v) => !v)}
        onToggleSpeak={handleToggleSpeak}
        onResetDemo={handleResetDemo}
      />
    </div>
  );
}
