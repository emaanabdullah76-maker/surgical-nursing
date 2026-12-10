import React, { useRef, useState } from 'react';
import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';
import {
  ArrowLeft,
  FileDown,
  GraduationCap,
  Loader2,
  Printer,
} from 'lucide-react';
import { DEVELOPER_FB_URL } from '../../config';
import { useLanguage } from '../../context/LanguageContext';
import { useSurgical } from '../../context/SurgicalContext';
import {
  PMH_CONDITIONS,
  ROS_CATEGORIES,
  valOrDash,
} from '../../data/clinicalConstants';

interface SurgicalSummaryPdfProps {
  onEdit: () => void;
  onBackHome: () => void;
}

export const SurgicalSummaryPdf: React.FC<SurgicalSummaryPdfProps> = ({
  onEdit,
  onBackHome,
}) => {
  const { surgicalData } = useSurgical();
  const { isRtl, t } = useLanguage();
  const reportRef = useRef<HTMLElement>(null);
  const [exporting, setExporting] = useState(false);
  const [exportMessage, setExportMessage] = useState<string | null>(null);

  const s1 = surgicalData.step1;
  const s2 = surgicalData.step2;
  const s3 = surgicalData.step3;

  const localizedSource = s1.source ? t.step1.sourceOptions[s1.source] : '—';
  const sourceString =
    s1.source === 'Secondary (Other)' && s1.secondarySourceDetail.trim()
      ? `${localizedSource} (${s1.secondarySourceDetail.trim()})`
      : localizedSource;

  const localizedSex = s1.sex ? t.step1.sexOptions[s1.sex] : '—';

  const bannerParts = t.pdf.reportBannerTitle.includes('|')
    ? t.pdf.reportBannerTitle.split('|').map((s) => s.trim())
    : [t.pdf.reportBannerTitle, ''];
  const bannerOrg = bannerParts[0] || t.pdf.reportBannerTitle;
  const bannerMain = bannerParts[1] || '';

  const handleDownloadPdf = async () => {
    if (!reportRef.current || exporting) return;
    setExporting(true);
    setExportMessage(null);
    let offscreenContainer: HTMLDivElement | null = null;

    try {
      if (document.fonts?.ready) {
        await document.fonts.ready;
      }

      const studentName = s1.student.trim();
      const patientName = s1.patientName.trim();
      const date = s1.caseDate.trim();

      const safeStudent = studentName.replace(/[/\\?%*:|"<>]/g, '_') || 'Student';
      const safePatient = patientName.replace(/[/\\?%*:|"<>]/g, '_');
      const safeDate = date.replace(/[/\\?%*:|"<>]/g, '_');

      const nameParts = [safeStudent, 'Surgical_Report'];
      if (safePatient) nameParts.push(safePatient);
      if (safeDate) nameParts.push(safeDate);
      const fileName = `${nameParts.join('_')}.pdf`;

      // 1. Create an offscreen wrapper to force exact A4 document width of 794px
      offscreenContainer = document.createElement('div');
      offscreenContainer.style.position = 'fixed';
      offscreenContainer.style.top = '0';
      offscreenContainer.style.left = '-9999px';
      offscreenContainer.style.width = '794px';
      offscreenContainer.style.minWidth = '794px';
      offscreenContainer.style.maxWidth = '794px';
      offscreenContainer.style.backgroundColor = '#ffffff';
      offscreenContainer.style.zIndex = '-9999';
      offscreenContainer.style.boxSizing = 'border-box';
      offscreenContainer.style.margin = '0';
      offscreenContainer.style.padding = '0';
      offscreenContainer.setAttribute('dir', isRtl ? 'rtl' : 'ltr');

      // 2. Clone report container and apply strict A4 794px + 28px padding styles
      const clone = reportRef.current.cloneNode(true) as HTMLElement;
      clone.id = 'surgical-pdf-report-clone';
      clone.style.width = '794px';
      clone.style.minWidth = '794px';
      clone.style.maxWidth = '794px';
      clone.style.padding = '28px';
      clone.style.boxSizing = 'border-box';
      clone.style.boxShadow = 'none';
      clone.style.border = 'none';
      clone.style.borderRadius = '0';
      clone.style.margin = '0';
      clone.style.backgroundColor = '#ffffff';

      // 3. Force multi-column clinical desktop layout on the clone so mobile viewport breakpoints do not collapse columns
      clone.querySelectorAll<HTMLElement>('.pdf-grid-4').forEach((el) => {
        el.style.display = 'grid';
        el.style.gridTemplateColumns = 'repeat(4, minmax(0, 1fr))';
      });
      clone.querySelectorAll<HTMLElement>('.pdf-col-4').forEach((el) => {
        el.style.gridColumn = 'span 4 / span 4';
      });
      clone.querySelectorAll<HTMLElement>('.pdf-grid-3').forEach((el) => {
        el.style.display = 'grid';
        el.style.gridTemplateColumns = 'repeat(3, minmax(0, 1fr))';
      });
      clone.querySelectorAll<HTMLElement>('.pdf-grid-5').forEach((el) => {
        el.style.display = 'grid';
        el.style.gridTemplateColumns = 'repeat(5, minmax(0, 1fr))';
      });

      offscreenContainer.appendChild(clone);
      document.body.appendChild(offscreenContainer);

      // Brief frame wait to ensure cloned layout metrics are finalized
      await new Promise((resolve) => setTimeout(resolve, 60));

      // 4. Initialize A4 portrait PDF with 10mm margins (190mm content width)
      const pdf = new jsPDF('p', 'mm', 'a4');
      const margin = 10;
      const contentWidth = 190;
      const maxBottomY = 287; // 297mm page height - 10mm bottom margin
      const gapMm = 3.6; // ~14px spacing scaled to mm for A4

      let currentY = margin;

      // 5. Smart section-by-section pagination: query all .pdf-section blocks
      const sections = Array.from(clone.querySelectorAll<HTMLElement>('.pdf-section'));

      if (sections.length > 0) {
        for (let i = 0; i < sections.length; i++) {
          const sec = sections[i];

          const dataUrl = await toPng(sec, {
            pixelRatio: 2,
            backgroundColor: '#ffffff',
            skipFonts: true,
          });

          const img = new Image();
          img.src = dataUrl;
          await new Promise((resolve, reject) => {
            img.onload = resolve;
            img.onerror = reject;
          });

          const sectionHeightMm = (img.height * contentWidth) / img.width;

          // If adding this section exceeds bottom margin (287mm), start clean on a new A4 page
          if (currentY > margin && currentY + sectionHeightMm > maxBottomY) {
            pdf.addPage();
            currentY = margin;
          }

          pdf.addImage(
            dataUrl,
            'PNG',
            margin,
            currentY,
            contentWidth,
            sectionHeightMm
          );

          currentY += sectionHeightMm + gapMm;
        }
      } else {
        // Fallback: capture entire clone if no sections are matched
        const dataUrl = await toPng(clone, {
          pixelRatio: 2,
          backgroundColor: '#ffffff',
          skipFonts: true,
          width: 794,
        });
        const img = new Image();
        img.src = dataUrl;
        await new Promise((resolve, reject) => {
          img.onload = resolve;
          img.onerror = reject;
        });
        const totalHeightMm = (img.height * contentWidth) / img.width;
        pdf.addImage(dataUrl, 'PNG', margin, margin, contentWidth, totalHeightMm);
      }

      pdf.save(fileName);
      setExportMessage(`${t.pdf.downloadedPrefix} ${fileName}`);
    } catch (err) {
      console.error(err);
      setExportMessage('Failed to generate PDF. Please try again.');
    } finally {
      // 6. Ensure offscreen clone is promptly removed from DOM
      if (offscreenContainer && offscreenContainer.parentNode) {
        offscreenContainer.parentNode.removeChild(offscreenContainer);
      }
      setExporting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-3.5rem)] portal-transition w-full max-w-[794px] mx-auto flex flex-col justify-between">
      <div className="flex flex-col gap-3.5 px-4 pt-4 pb-6">
        {/* Top Action Header */}
        <header className="no-print flex items-center justify-between gap-2">
          <div className="flex flex-col">
            <span className="text-[13px] font-semibold text-[#0369A1]">
              {t.pdf.topSubtitle}
            </span>
            <span className="text-xs font-medium text-[#64748B]">
              {t.pdf.topTitle}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBackHome}
              className="text-xs font-semibold text-[#64748B] hover:text-[#0F172A] underline-offset-2 hover:underline"
            >
              {t.pdf.allRotations}
            </button>
            <span className="px-2 py-0.5 rounded-[8px] bg-[#E0F2FE] text-[#0369A1] text-xs font-semibold">
              {t.pdf.ready}
            </span>
          </div>
        </header>

        {exportMessage && (
          <div
            role="status"
            aria-live="polite"
            className="no-print px-3.5 py-2 rounded-[14px] bg-[#E0F2FE] text-[#0369A1] border border-[#0369A1]/25 text-xs font-medium"
          >
            {exportMessage}
          </div>
        )}

        {/* Printable A4 Report Container (Standard 794px desktop, responsive on mobile) */}
        <article
          ref={reportRef}
          id="surgical-pdf-report"
          dir={isRtl ? 'rtl' : 'ltr'}
          aria-label={t.pdf.reportAriaLabel}
          style={{
            backgroundColor: '#FFFFFF',
            color: '#0F172A',
            borderColor: '#E2E8F0',
          }}
          className={`print-report-sheet rounded-[20px] p-4 sm:p-6 shadow-[0_8px_24px_-4px_rgba(15,23,42,0.06)] border flex flex-col gap-[14px] ${
            isRtl ? "font-['Noto_Sans_Arabic',sans-serif]" : ''
          }`}
        >
          {/* Section: Header & Patient Identification */}
          <div
            style={{ backgroundColor: '#FFFFFF' }}
            className="pdf-section flex flex-col gap-2.5 h-auto"
          >
            {/* Report Header: Auto height, gap-2, pt-4 pb-5 px-6, border-b-2 border-[#0369A1] */}
            <header
              style={{
                breakInside: 'avoid',
                backgroundColor: '#FFFFFF',
              }}
              className="h-auto flex flex-col items-center justify-center gap-2 pt-4 pb-5 px-6 border-b-2 border-[#0369A1]"
            >
              <div className="flex items-center justify-center gap-2">
                <span
                  style={{ backgroundColor: '#E0F2FE', color: '#0369A1' }}
                  className="w-7 h-7 rounded-full flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <GraduationCap className="w-4 h-4" />
                </span>
                <span
                  style={{ color: '#64748B' }}
                  className="text-xs sm:text-[13px] font-semibold tracking-wide leading-relaxed text-center"
                >
                  {bannerOrg}
                </span>
              </div>
              <h1
                style={{ color: '#0369A1' }}
                className="font-display text-[16px] sm:text-[17px] font-bold leading-relaxed text-center tracking-tight"
              >
                {bannerMain || bannerOrg}
              </h1>
            </header>

            {/* Clinical Header & Patient Identification */}
            <section
              aria-label={t.pdf.identificationTitle}
              style={{ borderColor: '#E2E8F0', breakInside: 'avoid', backgroundColor: '#FFFFFF' }}
              className="print-avoid-break rounded-[12px] border overflow-hidden"
            >
              <div
                style={{
                  backgroundColor: '#E0F2FE',
                  color: '#0369A1',
                  borderColor: '#E2E8F0',
                }}
                className="px-2.5 py-1 text-[12px] font-bold border-b"
              >
                {t.pdf.identificationTitle}
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 pdf-grid-4 text-[10.5px] leading-snug">
                {[
                  [t.step1.student, valOrDash(s1.student)],
                  [t.step1.examiner, valOrDash(s1.examiner)],
                  [t.step1.rotation, valOrDash(s1.rotation)],
                  [t.step1.ward, valOrDash(s1.ward)],
                  [t.step1.mrn, valOrDash(s1.mrn)],
                  [t.step1.patientId, valOrDash(s1.patientId)],
                  [
                    t.step1.dateTime,
                    `${valOrDash(s1.caseDate)} / ${valOrDash(s1.caseTime)}`,
                  ],
                  [t.step1.bloodGroup, valOrDash(s1.bloodGroup)],
                  [t.step1.patientName, valOrDash(s1.patientName)],
                  [t.step1.ageSex, `${valOrDash(s1.age)} / ${localizedSex}`],
                  [t.step1.occupation, valOrDash(s1.occupation)],
                  [t.step1.place, valOrDash(s1.place)],
                ].map(([label, val]) => (
                  <div
                    key={label}
                    style={{ borderColor: '#E2E8F0' }}
                    className="px-2.5 py-2 border-b border-e flex flex-col gap-0.5 min-w-0"
                  >
                    <span
                      style={{ color: '#64748B' }}
                      className="text-[10px] font-semibold"
                    >
                      {label}
                    </span>
                    <span
                      style={{ color: '#0F172A' }}
                      className="text-[10.5px] font-medium tabular-nums break-words leading-relaxed"
                    >
                      {val}
                    </span>
                  </div>
                ))}
                <div
                  style={{ borderColor: '#E2E8F0' }}
                  className="col-span-2 md:col-span-4 pdf-col-4 px-2.5 py-2 flex flex-col gap-0.5 min-w-0"
                >
                  <span
                    style={{ color: '#64748B' }}
                    className="text-[10px] font-semibold"
                  >
                    {t.step1.sourceReliability}
                  </span>
                  <span
                    style={{ color: '#0F172A' }}
                    className="text-[10.5px] font-medium break-words leading-relaxed"
                  >
                    {sourceString} / {valOrDash(s1.reliability)}
                  </span>
                </div>
              </div>
            </section>
          </div>

          {/* 1. Chief Complaint (CC) */}
          <section
            style={{ borderColor: '#E2E8F0', backgroundColor: '#FFFFFF' }}
            className="pdf-section rounded-[12px] border overflow-hidden"
          >
            <div
              style={{
                backgroundColor: '#F8FAFC',
                color: '#0F172A',
                borderColor: '#E2E8F0',
                breakAfter: 'avoid',
              }}
              className="px-2.5 py-1 text-[12px] font-bold border-b"
            >
              {t.pdf.section1Title}
            </div>
            <p
              style={{ color: '#0F172A' }}
              className="p-2.5 text-[10.5px] leading-relaxed whitespace-pre-wrap break-words"
            >
              {valOrDash(s1.cc)}
            </p>
          </section>

          {/* 2. History of Present Illness (HPI) */}
          <section
            style={{ borderColor: '#E2E8F0', backgroundColor: '#FFFFFF' }}
            className="pdf-section rounded-[12px] border overflow-hidden"
          >
            <div
              style={{
                backgroundColor: '#E0F2FE',
                color: '#0369A1',
                borderColor: '#E2E8F0',
                breakAfter: 'avoid',
              }}
              className="px-2.5 py-1 text-[12px] font-bold border-b"
            >
              {t.pdf.section2Title}
            </div>
            <p
              style={{ color: '#0F172A' }}
              className="p-2.5 text-[10.5px] leading-relaxed whitespace-pre-wrap break-words"
            >
              {valOrDash(s1.hpi)}
            </p>
          </section>

          {/* 3. Past Medical History (PMH) */}
          <section
            style={{ borderColor: '#E2E8F0', backgroundColor: '#FFFFFF', breakInside: 'avoid' }}
            className="pdf-section print-avoid-break rounded-[12px] border overflow-hidden"
          >
            <div
              style={{
                backgroundColor: '#F8FAFC',
                color: '#0F172A',
                borderColor: '#E2E8F0',
                breakAfter: 'avoid',
              }}
              className="px-2.5 py-1 text-[12px] font-bold border-b"
            >
              {t.pdf.section3Title}
            </div>
            <div className="p-2.5 flex flex-col gap-2 text-[10.5px]">
              <div className="grid grid-cols-2 md:grid-cols-3 pdf-grid-3 gap-1.5">
                {PMH_CONDITIONS.map((cond) => {
                  const checked = s2.pmhSelected.includes(cond);
                  const condLabel = t.step2.pmhConditions[cond] || cond;
                  return (
                    <div key={cond} className="flex items-center gap-1.5 min-w-0">
                      <span
                        aria-hidden="true"
                        style={{ color: checked ? '#0369A1' : '#64748B' }}
                        className="text-[11px] leading-none font-bold shrink-0"
                      >
                        {checked ? '☑' : '☐'}
                      </span>
                      <span
                        style={{
                          color: checked ? '#0F172A' : '#64748B',
                          fontWeight: checked ? 600 : 400,
                        }}
                        className="text-[10.5px] break-words leading-relaxed"
                      >
                        {condLabel}
                      </span>
                    </div>
                  );
                })}
              </div>
              <div
                style={{ borderColor: '#E2E8F0' }}
                className="pt-1.5 border-t text-[10.5px] break-words whitespace-pre-wrap leading-relaxed"
              >
                <span style={{ color: '#64748B' }} className="font-semibold">
                  {t.step2.otherLabel}:{' '}
                </span>
                <span style={{ color: '#0F172A' }}>
                  {valOrDash(s2.pmhOther)}
                </span>
              </div>
            </div>
          </section>

          {/* 4. Past Surgical History (PSH) Table */}
          <section
            style={{ borderColor: '#E2E8F0', backgroundColor: '#FFFFFF' }}
            className="pdf-section rounded-[12px] border overflow-hidden"
          >
            <div
              style={{
                backgroundColor: '#E0F2FE',
                color: '#0369A1',
                borderColor: '#E2E8F0',
                breakAfter: 'avoid',
              }}
              className="px-2.5 py-1 text-[12px] font-bold border-b"
            >
              {t.pdf.section4Title}
            </div>
            <table className="w-full table-fixed text-[10.5px] border-collapse">
              <thead>
                <tr
                  style={{
                    backgroundColor: '#F8FAFC',
                    borderColor: '#E2E8F0',
                  }}
                  className="border-b text-start"
                >
                  <th
                    style={{ color: '#64748B', borderColor: '#E2E8F0' }}
                    className="px-2.5 py-1.5 font-semibold border-e w-[38%] text-[10px]"
                  >
                    {t.pdf.pshHeaders.procedure}
                  </th>
                  <th
                    style={{ color: '#64748B', borderColor: '#E2E8F0' }}
                    className="px-2.5 py-1.5 font-semibold border-e w-[16%] text-[10px]"
                  >
                    {t.pdf.pshHeaders.year}
                  </th>
                  <th
                    style={{ color: '#64748B' }}
                    className="px-2.5 py-1.5 font-semibold w-[46%] text-[10px]"
                  >
                    {t.pdf.pshHeaders.notes}
                  </th>
                </tr>
              </thead>
              <tbody>
                {s2.pshEntries.map((p, i) => (
                  <tr
                    key={p.id}
                    style={{ borderColor: '#E2E8F0', breakInside: 'avoid' }}
                    className={`print-avoid-break ${
                      i < s2.pshEntries.length - 1 ? 'border-b' : ''
                    }`}
                  >
                    <td
                      style={{ borderColor: '#E2E8F0' }}
                      className="px-2.5 py-2 border-e font-medium align-top break-words whitespace-pre-wrap leading-relaxed"
                    >
                      {valOrDash(p.procedure)}
                    </td>
                    <td
                      style={{ borderColor: '#E2E8F0' }}
                      className="px-2.5 py-2 border-e tabular-nums align-top break-words leading-relaxed"
                    >
                      {valOrDash(p.year)}
                    </td>
                    <td className="px-2.5 py-2 align-top break-words whitespace-pre-wrap leading-relaxed">
                      {valOrDash(p.notes)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          {/* 5. Medications Table */}
          <section
            style={{ borderColor: '#E2E8F0', backgroundColor: '#FFFFFF' }}
            className="pdf-section rounded-[12px] border overflow-hidden"
          >
            <div
              style={{
                backgroundColor: '#F8FAFC',
                color: '#0F172A',
                borderColor: '#E2E8F0',
                breakAfter: 'avoid',
              }}
              className="px-2.5 py-1 text-[12px] font-bold border-b"
            >
              {t.pdf.section5Title}
            </div>
            <table className="w-full table-fixed text-[10.5px] border-collapse">
              <thead>
                <tr
                  style={{
                    backgroundColor: '#F8FAFC',
                    borderColor: '#E2E8F0',
                  }}
                  className="border-b text-start"
                >
                  <th
                    style={{ color: '#64748B', borderColor: '#E2E8F0' }}
                    className="px-2.5 py-1.5 font-semibold border-e w-[32%] text-[10px]"
                  >
                    {t.pdf.medHeaders.name}
                  </th>
                  <th
                    style={{ color: '#64748B', borderColor: '#E2E8F0' }}
                    className="px-2.5 py-1.5 font-semibold border-e w-[20%] text-[10px]"
                  >
                    {t.pdf.medHeaders.dose}
                  </th>
                  <th
                    style={{ color: '#64748B', borderColor: '#E2E8F0' }}
                    className="px-2.5 py-1.5 font-semibold border-e w-[26%] text-[10px]"
                  >
                    {t.pdf.medHeaders.freq}
                  </th>
                  <th
                    style={{ color: '#64748B' }}
                    className="px-2.5 py-1.5 font-semibold w-[22%] text-[10px]"
                  >
                    {t.pdf.medHeaders.route}
                  </th>
                </tr>
              </thead>
              <tbody>
                {s2.medEntries.map((m, i) => {
                  const hasData =
                    m.name.trim() || m.dose.trim() || m.freq.trim();
                  const routeLabel = !hasData
                    ? '—'
                    : m.route === 'Other' && m.customRoute.trim()
                    ? m.customRoute.trim()
                    : t.step2.routes[m.route];
                  return (
                    <tr
                      key={m.id}
                      style={{ borderColor: '#E2E8F0', breakInside: 'avoid' }}
                      className={`print-avoid-break ${
                        i < s2.medEntries.length - 1 ? 'border-b' : ''
                      }`}
                    >
                      <td
                        style={{ borderColor: '#E2E8F0' }}
                        className="px-2.5 py-2 border-e font-medium align-top break-words whitespace-pre-wrap leading-relaxed"
                      >
                        {valOrDash(m.name)}
                      </td>
                      <td
                        style={{ borderColor: '#E2E8F0' }}
                        className="px-2.5 py-2 border-e align-top break-words leading-relaxed"
                      >
                        {valOrDash(m.dose)}
                      </td>
                      <td
                        style={{ borderColor: '#E2E8F0' }}
                        className="px-2.5 py-2 border-e align-top break-words leading-relaxed"
                      >
                        {valOrDash(m.freq)}
                      </td>
                      <td className="px-2.5 py-2 align-top break-words leading-relaxed">
                        {routeLabel}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </section>

          {/* 6. Allergies & Intolerances Table */}
          <section
            style={{ borderColor: '#E2E8F0', backgroundColor: '#FFFFFF' }}
            className="pdf-section rounded-[12px] border overflow-hidden"
          >
            <div
              style={{
                backgroundColor: '#E0F2FE',
                color: '#0369A1',
                borderColor: '#E2E8F0',
                breakAfter: 'avoid',
              }}
              className="px-2.5 py-1 text-[12px] font-bold border-b"
            >
              {t.pdf.section6Title}
            </div>
            <table className="w-full table-fixed text-[10.5px] border-collapse">
              <thead>
                <tr
                  style={{
                    backgroundColor: '#F8FAFC',
                    borderColor: '#E2E8F0',
                  }}
                  className="border-b text-start"
                >
                  <th
                    style={{ color: '#64748B', borderColor: '#E2E8F0' }}
                    className="px-2.5 py-1.5 font-semibold border-e w-2/5 text-[10px]"
                  >
                    {t.pdf.allergyHeaders.allergenCategory}
                  </th>
                  <th
                    style={{ color: '#64748B' }}
                    className="px-2.5 py-1.5 font-semibold w-3/5 text-[10px]"
                  >
                    {t.pdf.allergyHeaders.reactionNotes}
                  </th>
                </tr>
              </thead>
              <tbody>
                {s2.allergyEntries.map((a, i) => {
                  const activeBullets = a.bullets
                    .map((b) => b.trim())
                    .filter(Boolean);
                  const categoryLabel = t.step2.allergenCategories[a.category];
                  const allergenText = a.allergen.trim()
                    ? `${a.allergen.trim()} (${categoryLabel})`
                    : `— (${categoryLabel})`;
                  return (
                    <tr
                      key={a.id}
                      style={{ borderColor: '#E2E8F0', breakInside: 'avoid' }}
                      className={`print-avoid-break ${
                        i < s2.allergyEntries.length - 1 ? 'border-b' : ''
                      }`}
                    >
                      <td
                        style={{ borderColor: '#E2E8F0' }}
                        className="px-2.5 py-2 border-e align-top font-medium break-words leading-relaxed text-[10.5px]"
                      >
                        {allergenText}
                      </td>
                      <td className="px-2.5 py-2 align-top break-words leading-relaxed text-[10.5px]">
                        {activeBullets.length > 0 ? (
                          <ul className="list-disc list-inside break-words leading-relaxed">
                            {activeBullets.map((b, bIdx) => (
                              <li key={bIdx} className="break-words">
                                {b}
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <span>{a.note.trim() ? '' : '—'}</span>
                        )}
                        {a.note.trim() && (
                          <div
                            style={{ color: '#64748B' }}
                            className={`${
                              activeBullets.length > 0 ? 'mt-1' : ''
                            } whitespace-pre-wrap break-words leading-relaxed text-[10px]`}
                          >
                            {a.note}
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </section>

          {/* 7. Family History (FH) */}
          <section
            style={{ borderColor: '#E2E8F0', backgroundColor: '#FFFFFF', breakInside: 'avoid' }}
            className="pdf-section print-avoid-break rounded-[12px] border overflow-hidden"
          >
            <div
              style={{
                backgroundColor: '#F8FAFC',
                color: '#0F172A',
                borderColor: '#E2E8F0',
                breakAfter: 'avoid',
              }}
              className="px-2.5 py-1 text-[12px] font-bold border-b"
            >
              {t.pdf.section7Title}
            </div>
            <div className="grid grid-cols-2 text-[10.5px]">
              <div
                style={{ borderColor: '#E2E8F0' }}
                className="px-2.5 py-2 border-b border-e min-w-0"
              >
                <span
                  style={{ color: '#64748B' }}
                  className="text-[10px] font-semibold block"
                >
                  {t.step3.mother}
                </span>
                <span className="break-words whitespace-pre-wrap leading-relaxed">
                  {valOrDash(s3.fh.mother)}
                </span>
              </div>
              <div
                style={{ borderColor: '#E2E8F0' }}
                className="px-2.5 py-2 border-b min-w-0"
              >
                <span
                  style={{ color: '#64748B' }}
                  className="text-[10px] font-semibold block"
                >
                  {t.step3.father}
                </span>
                <span className="break-words whitespace-pre-wrap leading-relaxed">
                  {valOrDash(s3.fh.father)}
                </span>
              </div>
              <div
                style={{ borderColor: '#E2E8F0' }}
                className="px-2.5 py-2 border-e min-w-0"
              >
                <span
                  style={{ color: '#64748B' }}
                  className="text-[10px] font-semibold block"
                >
                  {t.step3.siblings}
                </span>
                <span className="break-words whitespace-pre-wrap leading-relaxed">
                  {valOrDash(s3.fh.siblings)}
                </span>
              </div>
              <div className="px-2.5 py-2 min-w-0">
                <span
                  style={{ color: '#64748B' }}
                  className="text-[10px] font-semibold block"
                >
                  {t.step3.notable}
                </span>
                <span className="break-words whitespace-pre-wrap leading-relaxed">
                  {valOrDash(s3.fh.notable)}
                </span>
              </div>
            </div>
          </section>

          {/* 8. Social History (SH) */}
          <section
            style={{ borderColor: '#E2E8F0', backgroundColor: '#FFFFFF', breakInside: 'avoid' }}
            className="pdf-section print-avoid-break rounded-[12px] border overflow-hidden"
          >
            <div
              style={{
                backgroundColor: '#E0F2FE',
                color: '#0369A1',
                borderColor: '#E2E8F0',
                breakAfter: 'avoid',
              }}
              className="px-2.5 py-1 text-[12px] font-bold border-b"
            >
              {t.pdf.section8Title}
            </div>
            <div className="grid grid-cols-2 text-[10.5px]">
              <div
                style={{ borderColor: '#E2E8F0' }}
                className="px-2.5 py-2 border-b border-e min-w-0"
              >
                <span
                  style={{ color: '#64748B' }}
                  className="text-[10px] font-semibold block"
                >
                  {t.step3.tobacco}
                </span>
                <span className="break-words whitespace-pre-wrap leading-relaxed">
                  {valOrDash(s3.sh.tobacco)}
                </span>
              </div>
              <div
                style={{ borderColor: '#E2E8F0' }}
                className="px-2.5 py-2 border-b min-w-0"
              >
                <span
                  style={{ color: '#64748B' }}
                  className="text-[10px] font-semibold block"
                >
                  {t.step3.alcohol}
                </span>
                <span className="break-words whitespace-pre-wrap leading-relaxed">
                  {valOrDash(s3.sh.alcohol)}
                </span>
              </div>
              <div
                style={{ borderColor: '#E2E8F0' }}
                className="px-2.5 py-2 border-e min-w-0"
              >
                <span
                  style={{ color: '#64748B' }}
                  className="text-[10px] font-semibold block"
                >
                  {t.step3.illicitDrugs}
                </span>
                <span className="break-words whitespace-pre-wrap leading-relaxed">
                  {valOrDash(s3.sh.illicitDrugs)}
                </span>
              </div>
              <div className="px-2.5 py-2 min-w-0">
                <span
                  style={{ color: '#64748B' }}
                  className="text-[10px] font-semibold block"
                >
                  {t.step3.occupHome}
                </span>
                <span className="break-words whitespace-pre-wrap leading-relaxed">
                  {valOrDash(s3.sh.occupHome)}
                </span>
              </div>
            </div>
          </section>

          {/* 9. Review of Systems (ROS) — All 10 Categories */}
          <section
            style={{ borderColor: '#E2E8F0', backgroundColor: '#FFFFFF' }}
            className="pdf-section rounded-[12px] border overflow-hidden"
          >
            <div
              style={{
                backgroundColor: '#F8FAFC',
                color: '#0F172A',
                borderColor: '#E2E8F0',
                breakAfter: 'avoid',
              }}
              className="px-2.5 py-1 text-[12px] font-bold border-b"
            >
              {t.pdf.section9Title}
            </div>
            <div className="p-2.5 flex flex-col gap-2 text-[10px]">
              <div className="grid grid-cols-2 md:grid-cols-5 pdf-grid-5 gap-1.5">
                {ROS_CATEGORIES.map((cat, idx) => (
                  <div
                    key={cat.name}
                    style={{ borderColor: '#E2E8F0', breakInside: 'avoid' }}
                    className="print-avoid-break rounded border overflow-hidden min-w-0"
                  >
                    <div
                      style={{
                        backgroundColor: idx % 2 === 0 ? '#E0F2FE' : '#F8FAFC',
                        color: idx % 2 === 0 ? '#0369A1' : '#0F172A',
                        borderColor: '#E2E8F0',
                      }}
                      className="px-1.5 py-0.5 font-bold text-[9.5px] border-b break-words"
                    >
                      {t.step3.rosCategories[cat.name] || cat.name}
                    </div>
                    <div className="p-1 flex flex-col gap-0.5">
                      {cat.items.map((sym) => {
                        const checked = !!s3.rosSelected[`${cat.name}:${sym}`];
                        return (
                          <div
                            key={sym}
                            className="flex items-start gap-1 min-w-0"
                          >
                            <span
                              aria-hidden="true"
                              style={{ color: checked ? '#0369A1' : '#64748B' }}
                              className="text-[10.5px] leading-none font-bold shrink-0 mt-0.5"
                            >
                              {checked ? '☑' : '☐'}
                            </span>
                            <span
                              style={{
                                color: checked ? '#0F172A' : '#64748B',
                                fontWeight: checked ? 600 : 400,
                              }}
                              className="text-[9.5px] leading-tight break-words min-w-0"
                            >
                              {t.step3.rosSymptoms[sym] || sym}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
              <div
                style={{ borderColor: '#E2E8F0' }}
                className="pt-1.5 border-t text-[10.5px] whitespace-pre-wrap break-words leading-relaxed"
              >
                <span style={{ color: '#64748B' }} className="font-semibold">
                  {t.pdf.rosNotesPrefix}{' '}
                </span>
                <span style={{ color: '#0F172A' }}>
                  {valOrDash(s3.rosNotes)}
                </span>
              </div>
            </div>
          </section>

          {/* Bottom Attribution Footer — Centered in both LTR & RTL */}
          <footer
            dir={isRtl ? 'rtl' : 'ltr'}
            style={{
              breakInside: 'avoid',
              borderColor: '#E2E8F0',
              backgroundColor: '#F8FAFC',
              color: '#64748B',
              textAlign: 'center',
            }}
            className="pdf-section print-avoid-break rounded-[12px] border w-full text-center flex flex-col items-center justify-center gap-2.5 py-4 px-6 font-body h-auto"
          >
            {/* Line 1: Adult Clinic Digital Assessment System */}
            <p
              style={{ color: '#0F172A', textAlign: 'center' }}
              className="block text-[10px] sm:text-[10.5px] font-medium leading-relaxed max-w-[680px] mx-auto text-center"
            >
              {t.pdf.attributionOrg}
            </p>

            {/* Line 2 (Bold): Developed by AB EMAAN */}
            <p
              style={{ color: '#0369A1', textAlign: 'center' }}
              className="block text-[10.5px] sm:text-[11px] font-bold leading-relaxed tracking-wide text-center"
            >
              {t.pdf.attributionDev}
            </p>

            {/* Line 3: Facebook — Ab Emaan */}
            <p
              style={{ color: '#0369A1', textAlign: 'center' }}
              className="block text-[10px] font-semibold leading-relaxed tracking-wide text-center"
            >
              <a
                href={DEVELOPER_FB_URL}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#0369A1', textDecoration: 'none' }}
                className="hover:underline"
              >
                {t.pdf.attributionFb}
              </a>
            </p>

            {/* Line 4 (Italic, muted slate): Motto */}
            <p
              style={{ color: '#64748B', textAlign: 'center' }}
              className="block text-[9.5px] italic leading-relaxed text-center"
            >
              {t.pdf.attributionMotto}
            </p>
          </footer>
        </article>
      </div>

      {/* Bottom Action Bar */}
      <footer className="no-print sticky bottom-0 z-20 bg-white/95 backdrop-blur-md border-t border-[#E2E8F0] px-4 py-3">
        <div className="max-w-[794px] mx-auto grid grid-cols-[auto_auto_1fr] gap-2.5 sm:gap-3">
          <button
            id="back-btn"
            type="button"
            onClick={onEdit}
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 bg-white text-[#0F172A] border border-[#E2E8F0] font-semibold text-sm px-4 sm:px-5 py-2.5 rounded-[14px] hover:bg-[#F8FAFC] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
            <span>{t.pdf.editBtn}</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 bg-[#E0F2FE] text-[#0369A1] border border-[#0369A1]/25 font-semibold text-sm px-4 py-2.5 rounded-[14px] hover:bg-[#E0F2FE]/80 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] transition-colors whitespace-nowrap shrink-0"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">{t.pdf.printBtn}</span>
          </button>

          <button
            id="download-pdf-btn"
            type="button"
            disabled={exporting}
            onClick={handleDownloadPdf}
            className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 bg-[#0369A1] text-white font-semibold text-sm sm:text-base px-5 py-2.5 rounded-[14px] shadow-[0_6px_20px_rgba(0,106,91,0.22)] hover:bg-[#005549] active:scale-[0.99] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] focus-visible:ring-offset-2 transition-colors whitespace-nowrap"
          >
            {exporting ? (
              <>
                <Loader2
                  className="w-4 h-4 animate-spin shrink-0"
                  aria-hidden="true"
                />
                <span>{t.pdf.generatingBtn}</span>
              </>
            ) : (
              <>
                <FileDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.pdf.downloadBtn}</span>
              </>
            )}
          </button>
        </div>
      </footer>
    </div>
  );
};
