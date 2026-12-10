import { useMemo, useState } from 'react';
import { DeveloperFooter } from './components/DeveloperFooter';
import { HomeView } from './components/HomeView';
import { TopNavHeader } from './components/TopNavHeader';
import { SurgicalStep1 } from './components/surgical/SurgicalStep1';
import { SurgicalStep2 } from './components/surgical/SurgicalStep2';
import { SurgicalStep3 } from './components/surgical/SurgicalStep3';
import { SurgicalSummaryPdf } from './components/surgical/SurgicalSummaryPdf';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { SurgicalProvider, useSurgical } from './context/SurgicalContext';
import type { RotationType, SurgicalStep } from './types/clinical';

function AppContent() {
  const { surgicalData, resetSurgical } = useSurgical();
  const { isRtl, t } = useLanguage();
  const [rotation, setRotation] = useState<RotationType>('home');
  const [surgicalStep, setSurgicalStep] = useState<SurgicalStep>(1);
  const [confirmHeaderReset, setConfirmHeaderReset] = useState(false);

  const hasSurgicalProgress = useMemo(() => {
    const s1 = surgicalData.step1;
    const s2 = surgicalData.step2;
    const s3 = surgicalData.step3;
    return Boolean(
      s1.student.trim() ||
        s1.patientName.trim() ||
        s1.cc.trim() ||
        s1.hpi.trim() ||
        s2.pmhSelected.length > 0 ||
        Object.values(s3.rosSelected).some(Boolean),
    );
  }, [surgicalData]);

  const handleClearSurgicalDraft = () => {
    resetSurgical({ preserveClinician: false });
    setSurgicalStep(1);
  };

  const handleResetCurrent = () => {
    if (rotation === 'surgical') {
      setConfirmHeaderReset(true);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className={`min-h-screen w-full medical-bg-pattern text-[#0F172A] flex flex-col ${
        isRtl ? "font-['Noto_Sans_Arabic',sans-serif]" : ''
      }`}
    >
      <TopNavHeader
        activeRotation={rotation}
        onNavigateHome={() => {
          setRotation('home');
          scrollToTop();
        }}
        onSelectSurgical={() => {
          setRotation('surgical');
          scrollToTop();
        }}
        onResetCurrent={handleResetCurrent}
      />

      {rotation === 'home' && (
        <HomeView
          surgicalDraft={surgicalData}
          hasSurgicalProgress={hasSurgicalProgress}
          onStartSurgical={() => {
            setRotation('surgical');
            scrollToTop();
          }}
          onResetSurgical={handleClearSurgicalDraft}
        />
      )}

      {rotation === 'surgical' && surgicalStep === 1 && (
        <SurgicalStep1
          onBackHome={() => {
            setRotation('home');
            scrollToTop();
          }}
          onNext={() => {
            setSurgicalStep(2);
            scrollToTop();
          }}
        />
      )}

      {rotation === 'surgical' && surgicalStep === 2 && (
        <SurgicalStep2
          onBack={() => {
            setSurgicalStep(1);
            scrollToTop();
          }}
          onNext={() => {
            setSurgicalStep(3);
            scrollToTop();
          }}
        />
      )}

      {rotation === 'surgical' && surgicalStep === 3 && (
        <SurgicalStep3
          onBack={() => {
            setSurgicalStep(2);
            scrollToTop();
          }}
          onComplete={() => {
            setSurgicalStep('summary');
            scrollToTop();
          }}
        />
      )}

      {rotation === 'surgical' && surgicalStep === 'summary' && (
        <SurgicalSummaryPdf
          onEdit={() => {
            setSurgicalStep(3);
            scrollToTop();
          }}
          onBackHome={() => {
            setRotation('home');
            scrollToTop();
          }}
        />
      )}

      {confirmHeaderReset && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="header-reset-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F172A]/40 backdrop-blur-xs portal-transition"
        >
          <div className="w-full max-w-sm bg-white rounded-[20px] p-5 shadow-[0_8px_30px_rgba(0,0,0,0.08)] border border-[#E2E8F0] flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <h2 id="header-reset-dialog-title" className="font-display text-base font-bold text-[#0F172A]">
                {t.dialogs.resetTitle}
              </h2>
              <p className="text-sm text-[#475569]">
                {t.dialogs.resetDescription}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmHeaderReset(false)}
                className="min-h-[42px] px-4 py-2 rounded-[14px] border border-[#E2E8F0] bg-white text-[#0F172A] text-sm font-semibold hover:bg-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1]"
              >
                {t.dialogs.cancel}
              </button>
              <button
                type="button"
                onClick={() => {
                  resetSurgical({ preserveClinician: true });
                  setSurgicalStep(1);
                  setConfirmHeaderReset(false);
                }}
                className="min-h-[42px] px-4 py-2 rounded-[14px] bg-[#EF4444] text-white text-sm font-semibold hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EF4444]"
              >
                {t.dialogs.clearReset}
              </button>
            </div>
          </div>
        </div>
      )}
      <DeveloperFooter />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <SurgicalProvider>
        <AppContent />
      </SurgicalProvider>
    </LanguageProvider>
  );
}
