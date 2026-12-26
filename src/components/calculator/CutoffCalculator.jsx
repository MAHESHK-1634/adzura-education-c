import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Calculator,
  Info,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useColleges } from '../../hooks/useColleges';
import {
  calculateAgricultureCutoff,
  calculateArtsSciencePercentage,
  calculateLawPercentage,
  calculateParamedicalCutoff,
  calculateTneaEngineeringCutoff,
  validateSubjectMark,
  validateTotalMarks,
} from '../../utils/cutoff';
import { Button } from '../common/Button';
import { CollegeCard } from '../colleges/CollegeCard';
import { CollegeModal } from '../colleges/CollegeModal';

const TABS = [
  { id: 'engineering', label: 'Engineering' },
  { id: 'paramedical', label: 'Paramedical' },
  { id: 'arts-science', label: 'Arts & Science' },
  { id: 'agriculture', label: 'Agriculture' },
  { id: 'law', label: 'Law' },
];

function MarkInputCard({ id, label, badge, value, onChange, error, placeholder = '0 – 100' }) {
  return (
    <div className="rounded-2xl border border-border bg-soft p-4">
      <label
        htmlFor={id}
        className="flex items-center justify-between gap-2 text-sm font-bold text-navy"
      >
        <span>{label}</span>
        {badge && <span className="text-[11px] font-semibold text-teal">{badge}</span>}
      </label>
      <input
        id={id}
        type="number"
        min="0"
        max="100"
        step="0.5"
        inputMode="decimal"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`mt-2.5 w-full min-h-[48px] rounded-xl border bg-surface px-4 py-2.5 text-lg font-extrabold text-navy placeholder:text-slate-light tabular-nums focus:outline-none focus:ring-2 ${
          error
            ? 'border-red-600 focus:ring-red-200'
            : 'border-border focus:border-teal focus:ring-teal/20'
        }`}
      />
      {error && <p className="mt-1.5 text-xs font-medium text-red-600">{error}</p>}
    </div>
  );
}

export function CutoffCalculator() {
  const [activeTab, setActiveTab] = useState('engineering');
  const [selectedCollege, setSelectedCollege] = useState(null);
  const { colleges } = useColleges();

  // Engineering state
  const [engMarks, setEngMarks] = useState({ maths: '', physics: '', chemistry: '' });

  // Paramedical state
  const [useSplitBiology, setUseSplitBiology] = useState(false);
  const [paraMarks, setParaMarks] = useState({
    biology: '',
    botany: '',
    zoology: '',
    physics: '',
    chemistry: '',
  });

  // Arts & Science state (4 core subjects, excluding Tamil and English)
  const [artsMarks, setArtsMarks] = useState(['', '', '', '']);

  // Agriculture state (TNAU: Bio-Maths or Pure Science)
  const [agriStream, setAgriStream] = useState('biomaths');
  const [agriMarks, setAgriMarks] = useState({
    maths: '',
    biology: '',
    botany: '',
    zoology: '',
    physics: '',
    chemistry: '',
  });

  // Law state (TNDALU 5-year Integrated LL.B.: total marks / board max marks * 100)
  const [lawMarks, setLawMarks] = useState({ obtained: '', maxTotal: '600' });

  // Engineering calculations & validation
  const engErrors = useMemo(
    () => ({
      maths: engMarks.maths === '' ? '' : validateSubjectMark(engMarks.maths, 'Mathematics'),
      physics: engMarks.physics === '' ? '' : validateSubjectMark(engMarks.physics, 'Physics'),
      chemistry:
        engMarks.chemistry === '' ? '' : validateSubjectMark(engMarks.chemistry, 'Chemistry'),
    }),
    [engMarks]
  );

  const engCutoff = useMemo(
    () =>
      calculateTneaEngineeringCutoff(
        engMarks.maths,
        engMarks.physics,
        engMarks.chemistry
      ),
    [engMarks]
  );

  const matchingEngColleges = useMemo(() => {
    if (engCutoff === null) return [];
    return colleges.filter(
      (college) =>
        college.stream === 'Engineering' &&
        college.sampleCutoffRange &&
        engCutoff >= college.sampleCutoffRange.min
    );
  }, [colleges, engCutoff]);

  // Paramedical calculations & validation
  const paraErrors = useMemo(
    () => ({
      biology:
        useSplitBiology || paraMarks.biology === ''
          ? ''
          : validateSubjectMark(paraMarks.biology, 'Biology'),
      botany:
        !useSplitBiology || paraMarks.botany === ''
          ? ''
          : validateSubjectMark(paraMarks.botany, 'Botany'),
      zoology:
        !useSplitBiology || paraMarks.zoology === ''
          ? ''
          : validateSubjectMark(paraMarks.zoology, 'Zoology'),
      physics: paraMarks.physics === '' ? '' : validateSubjectMark(paraMarks.physics, 'Physics'),
      chemistry:
        paraMarks.chemistry === '' ? '' : validateSubjectMark(paraMarks.chemistry, 'Chemistry'),
    }),
    [paraMarks, useSplitBiology]
  );

  const paraResult = useMemo(
    () =>
      calculateParamedicalCutoff({
        useSplitBiology,
        ...paraMarks,
      }),
    [paraMarks, useSplitBiology]
  );

  const medicalColleges = useMemo(
    () => colleges.filter((college) => college.stream === 'Medical and Nursing'),
    [colleges]
  );

  // Arts & Science calculations & validation
  const artsErrors = useMemo(
    () =>
      artsMarks.map((val, idx) =>
        val === '' ? '' : validateSubjectMark(val, `Core Subject ${idx + 1}`)
      ),
    [artsMarks]
  );

  const artsResult = useMemo(
    () => calculateArtsSciencePercentage(artsMarks),
    [artsMarks]
  );

  const artsColleges = useMemo(
    () => colleges.filter((college) => college.stream === 'Arts and Science'),
    [colleges]
  );

  // Agriculture calculations & validation
  const agriErrors = useMemo(
    () => ({
      maths:
        agriStream === 'purescience' || agriMarks.maths === ''
          ? ''
          : validateSubjectMark(agriMarks.maths, 'Mathematics'),
      biology:
        agriStream === 'purescience' || agriMarks.biology === ''
          ? ''
          : validateSubjectMark(agriMarks.biology, 'Biology'),
      botany:
        agriStream === 'biomaths' || agriMarks.botany === ''
          ? ''
          : validateSubjectMark(agriMarks.botany, 'Botany'),
      zoology:
        agriStream === 'biomaths' || agriMarks.zoology === ''
          ? ''
          : validateSubjectMark(agriMarks.zoology, 'Zoology'),
      physics: agriMarks.physics === '' ? '' : validateSubjectMark(agriMarks.physics, 'Physics'),
      chemistry:
        agriMarks.chemistry === '' ? '' : validateSubjectMark(agriMarks.chemistry, 'Chemistry'),
    }),
    [agriMarks, agriStream]
  );

  const agriResult = useMemo(
    () =>
      calculateAgricultureCutoff({
        stream: agriStream,
        ...agriMarks,
      }),
    [agriMarks, agriStream]
  );

  const agriColleges = useMemo(
    () =>
      colleges.filter((college) =>
        (college.courses || []).some((course) => /agri/i.test(course))
      ),
    [colleges]
  );

  // Law calculations & validation
  const lawErrors = useMemo(
    () => validateTotalMarks(lawMarks.obtained, lawMarks.maxTotal),
    [lawMarks]
  );

  const lawResult = useMemo(
    () => calculateLawPercentage(lawMarks.obtained, lawMarks.maxTotal),
    [lawMarks]
  );

  const lawColleges = useMemo(
    () => colleges.filter((college) => college.stream === 'Law'),
    [colleges]
  );

  // Active tab summary values for Result Panel
  const resultConfig = useMemo(() => {
    if (activeTab === 'engineering') {
      const pct = engCutoff !== null ? Math.min((engCutoff / 200) * 100, 100) : 0;
      return {
        badge: 'Estimated TNEA Cutoff',
        maxLabel: 'Out of 200',
        displayValue: engCutoff !== null ? `${engCutoff}` : '—',
        suffix: '/ 200',
        meterPct: pct,
        breakdown: [
          { label: 'Maths', value: engCutoff !== null ? Number(engMarks.maths) : '—' },
          {
            label: 'Physics / 2',
            value: engCutoff !== null ? Number((Number(engMarks.physics) / 2).toFixed(2)) : '—',
          },
          {
            label: 'Chem / 2',
            value: engCutoff !== null ? Number((Number(engMarks.chemistry) / 2).toFixed(2)) : '—',
          },
        ],
        disclaimer:
          'This calculator provides an estimated TNEA engineering cutoff. Always verify the current admission rules and official notifications.',
      };
    }

    if (activeTab === 'paramedical') {
      const pct = paraResult ? Math.min((paraResult.cutoff / 200) * 100, 100) : 0;
      return {
        badge: 'Estimated Paramedical Cutoff',
        maxLabel: 'Out of 200',
        displayValue: paraResult ? `${paraResult.cutoff}` : '—',
        suffix: '/ 200',
        meterPct: pct,
        breakdown: [
          {
            label: useSplitBiology ? 'Bio (Avg)' : 'Biology',
            value: paraResult ? paraResult.biologyMark : '—',
          },
          { label: 'Physics / 2', value: paraResult ? paraResult.physicsHalf : '—' },
          { label: 'Chem / 2', value: paraResult ? paraResult.chemistryHalf : '—' },
        ],
        disclaimer:
          "This calculator provides an estimated Paramedical Cutoff. Rules can differ by paramedical course—always check the current year's official prospectus and notifications.",
      };
    }

    if (activeTab === 'arts-science') {
      const pct = artsResult ? Math.min(artsResult.percentage, 100) : 0;
      return {
        badge: 'Estimated Arts & Science Percentage',
        maxLabel: 'Core 4 Subjects',
        displayValue: artsResult ? `${artsResult.percentage}%` : '—',
        suffix: 'Estimate',
        meterPct: pct,
        breakdown: [
          { label: 'Core Total', value: artsResult ? `${artsResult.total} / 400` : '—' },
          { label: 'Subjects', value: '4 Core' },
          { label: 'Languages', value: 'Excluded' },
        ],
        disclaimer:
          "This calculator provides an estimated Arts & Science Percentage (excluding Tamil and English). Arts colleges may use their own selection rules—always check the current year's official prospectus.",
      };
    }

    if (activeTab === 'agriculture') {
      const pct = agriResult ? Math.min((agriResult.cutoff / 200) * 100, 100) : 0;
      return {
        badge: 'Estimated Agriculture Cutoff',
        maxLabel: 'Out of 200',
        displayValue: agriResult ? `${agriResult.cutoff}` : '—',
        suffix: '/ 200',
        meterPct: pct,
        breakdown: [
          {
            label: agriStream === 'purescience' ? 'Bot / 2 + Zoo / 2' : 'Maths / 2 + Bio / 2',
            value: agriResult
              ? `${agriResult.firstHalf} + ${agriResult.fourthHalf}`
              : '—',
          },
          { label: 'Physics / 2', value: agriResult ? agriResult.physicsHalf : '—' },
          { label: 'Chem / 2', value: agriResult ? agriResult.chemistryHalf : '—' },
        ],
        disclaimer:
          "This calculator provides an estimated Agriculture cutoff out of 200 based on 4-subject scaling. Subject eligibility and board mark normalization depend on the current year's official TNAU prospectus.",
      };
    }

    const pct = lawResult ? Math.min(lawResult.percentage, 100) : 0;
    return {
      badge: 'Estimated Law Percentage',
      maxLabel: `Out of ${lawMarks.maxTotal || 600}`,
      displayValue: lawResult ? `${lawResult.percentage}%` : '—',
      suffix: 'Estimate',
      meterPct: pct,
      breakdown: [
        { label: 'Secured', value: lawResult ? lawResult.obtained : '—' },
        { label: 'Max Total', value: lawResult ? lawResult.maxTotal : lawMarks.maxTotal || '—' },
        { label: 'Subjects', value: 'All Included' },
      ],
      disclaimer:
        "This calculator provides an estimated 5-year integrated Law admission percentage across all Class 12 subjects. Specific LL.B. courses and category cutoffs depend on the current official TNDALU prospectus.",
    };
  }, [
    activeTab,
    engCutoff,
    engMarks,
    paraResult,
    useSplitBiology,
    artsResult,
    agriResult,
    agriStream,
    lawResult,
    lawMarks.maxTotal,
  ]);

  const handleResetActive = () => {
    if (activeTab === 'engineering') {
      setEngMarks({ maths: '', physics: '', chemistry: '' });
    } else if (activeTab === 'paramedical') {
      setParaMarks({ biology: '', botany: '', zoology: '', physics: '', chemistry: '' });
    } else if (activeTab === 'arts-science') {
      setArtsMarks(['', '', '', '']);
    } else if (activeTab === 'agriculture') {
      setAgriMarks({
        maths: '',
        biology: '',
        botany: '',
        zoology: '',
        physics: '',
        chemistry: '',
      });
    } else {
      setLawMarks({ obtained: '', maxTotal: '600' });
    }
  };

  const handleLoadExampleActive = () => {
    if (activeTab === 'engineering') {
      setEngMarks({ maths: '96', physics: '92', chemistry: '88' });
    } else if (activeTab === 'paramedical') {
      if (useSplitBiology) {
        setParaMarks({
          biology: '',
          botany: '96',
          zoology: '92',
          physics: '92',
          chemistry: '88',
        });
      } else {
        setParaMarks({
          biology: '94',
          botany: '',
          zoology: '',
          physics: '92',
          chemistry: '88',
        });
      }
    } else if (activeTab === 'arts-science') {
      setArtsMarks(['90', '92', '88', '90']);
    } else if (activeTab === 'agriculture') {
      if (agriStream === 'purescience') {
        setAgriMarks({
          maths: '',
          biology: '',
          botany: '86',
          zoology: '90',
          physics: '78',
          chemistry: '82',
        });
      } else {
        setAgriMarks({
          maths: '92',
          biology: '96',
          botany: '',
          zoology: '',
          physics: '86',
          chemistry: '88',
        });
      }
    } else {
      setLawMarks({ obtained: '480', maxTotal: '600' });
    }
  };

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Stream Tabs */}
      <div
        className="flex flex-wrap gap-1.5 rounded-2xl border border-border bg-surface p-1.5 shadow-xs w-full sm:w-fit"
        role="tablist"
        aria-label="Calculator streams"
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 sm:flex-none min-h-[42px] rounded-xl px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap text-center transition-all cursor-pointer ${
                isActive
                  ? 'bg-teal text-surface shadow-xs'
                  : 'text-slate hover:text-teal hover:bg-teal-soft/70'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Main Calculator Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* Left Inputs Card */}
        <div className="lg:col-span-7 rounded-3xl border border-border bg-surface p-5 sm:p-8 shadow-card flex flex-col justify-between space-y-6">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-teal">
                  {activeTab === 'engineering'
                    ? 'TNEA Engineering Formula'
                    : activeTab === 'paramedical'
                      ? 'Paramedical Cutoff Formula'
                      : activeTab === 'arts-science'
                        ? 'Arts & Science Percentage Formula'
                        : activeTab === 'agriculture'
                          ? 'TNAU Agriculture Cutoff Formula'
                          : '5-Year Law Admission Formula'}
                </span>
                <h2 className="mt-1 text-xl sm:text-2xl font-extrabold text-navy">
                  {activeTab === 'law'
                    ? 'Enter Total Class 12 Marks'
                    : 'Enter Class 12 Scores (0–100)'}
                </h2>
              </div>

              <button
                type="button"
                onClick={handleLoadExampleActive}
                className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl bg-teal-soft px-3.5 py-2 text-xs font-bold text-teal hover:bg-teal hover:text-surface transition-colors cursor-pointer self-start sm:self-auto"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {activeTab === 'engineering'
                  ? 'Try Example (96 / 92 / 88)'
                  : activeTab === 'paramedical'
                    ? 'Try Example (94 / 92 / 88)'
                    : activeTab === 'arts-science'
                      ? 'Try Example (360 / 400)'
                      : activeTab === 'agriculture'
                        ? agriStream === 'purescience'
                          ? 'Try Example (86 / 90 / 78 / 82)'
                          : 'Try Example (92 / 96 / 86 / 88)'
                        : 'Try Example (480 / 600)'}
              </button>
            </div>

            {activeTab === 'engineering' && (
              <>
                <p className="mt-2 text-xs sm:text-sm text-slate">
                  Formula: <strong className="text-navy">Mathematics + (Physics ÷ 2) + (Chemistry ÷ 2)</strong> — Maximum 200.
                </p>
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
                  <MarkInputCard
                    id="calc-maths"
                    label="Mathematics"
                    badge="100%"
                    value={engMarks.maths}
                    onChange={(val) => setEngMarks((prev) => ({ ...prev, maths: val }))}
                    error={engErrors.maths}
                  />
                  <MarkInputCard
                    id="calc-physics"
                    label="Physics"
                    badge="÷ 2"
                    value={engMarks.physics}
                    onChange={(val) => setEngMarks((prev) => ({ ...prev, physics: val }))}
                    error={engErrors.physics}
                  />
                  <MarkInputCard
                    id="calc-chemistry"
                    label="Chemistry"
                    badge="÷ 2"
                    value={engMarks.chemistry}
                    onChange={(val) => setEngMarks((prev) => ({ ...prev, chemistry: val }))}
                    error={engErrors.chemistry}
                  />
                </div>
              </>
            )}

            {activeTab === 'paramedical' && (
              <>
                <p className="mt-2 text-xs sm:text-sm text-slate">
                  Formula: <strong className="text-navy">Biology + (Physics ÷ 2) + (Chemistry ÷ 2)</strong> — Maximum 200.
                </p>

                {/* Biology mode switch (Combined Biology vs Separate Botany & Zoology) */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-ivory p-3.5">
                  <div className="flex items-start gap-2 text-xs text-navy">
                    <Info className="h-4 w-4 text-teal shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      Studied Botany and Zoology separately? Switch to enter both and use their average as Biology.
                    </span>
                  </div>
                  <div
                    className="grid grid-cols-2 sm:inline-flex w-full sm:w-auto rounded-xl border border-border bg-surface p-0.5 text-xs font-semibold shrink-0"
                    role="group"
                    aria-label="Biology mark mode"
                  >
                    <button
                      type="button"
                      onClick={() => setUseSplitBiology(false)}
                      className={`min-h-[38px] px-3 py-1.5 rounded-lg cursor-pointer transition-colors ${
                        !useSplitBiology ? 'bg-teal text-surface' : 'text-slate hover:text-navy'
                      }`}
                    >
                      Biology
                    </button>
                    <button
                      type="button"
                      onClick={() => setUseSplitBiology(true)}
                      className={`min-h-[38px] px-3 py-1.5 rounded-lg cursor-pointer transition-colors whitespace-nowrap ${
                        useSplitBiology ? 'bg-teal text-surface' : 'text-slate hover:text-navy'
                      }`}
                    >
                      Botany + Zoology
                    </button>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {!useSplitBiology ? (
                    <MarkInputCard
                      id="para-biology"
                      label="Biology"
                      badge="100%"
                      value={paraMarks.biology}
                      onChange={(val) => setParaMarks((prev) => ({ ...prev, biology: val }))}
                      error={paraErrors.biology}
                    />
                  ) : (
                    <>
                      <MarkInputCard
                        id="para-botany"
                        label="Botany"
                        badge="50% Bio"
                        value={paraMarks.botany}
                        onChange={(val) => setParaMarks((prev) => ({ ...prev, botany: val }))}
                        error={paraErrors.botany}
                      />
                      <MarkInputCard
                        id="para-zoology"
                        label="Zoology"
                        badge="50% Bio"
                        value={paraMarks.zoology}
                        onChange={(val) => setParaMarks((prev) => ({ ...prev, zoology: val }))}
                        error={paraErrors.zoology}
                      />
                    </>
                  )}

                  <MarkInputCard
                    id="para-physics"
                    label="Physics"
                    badge="÷ 2"
                    value={paraMarks.physics}
                    onChange={(val) => setParaMarks((prev) => ({ ...prev, physics: val }))}
                    error={paraErrors.physics}
                  />
                  <MarkInputCard
                    id="para-chemistry"
                    label="Chemistry"
                    badge="÷ 2"
                    value={paraMarks.chemistry}
                    onChange={(val) => setParaMarks((prev) => ({ ...prev, chemistry: val }))}
                    error={paraErrors.chemistry}
                  />
                </div>
              </>
            )}

            {activeTab === 'arts-science' && (
              <>
                <p className="mt-2 text-xs sm:text-sm text-slate">
                  Formula: <strong className="text-navy">(Total of 4 core subjects ÷ 400) × 100</strong>.
                </p>

                <div className="mt-4 flex items-center gap-2 rounded-2xl border border-border bg-ivory px-4 py-3 text-xs font-medium text-navy">
                  <Info className="h-4 w-4 text-teal shrink-0" aria-hidden="true" />
                  <span>Tamil and English are not included in this total.</span>
                </div>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {artsMarks.map((val, idx) => (
                    <MarkInputCard
                      key={`core-subject-${idx + 1}`}
                      id={`arts-core-${idx + 1}`}
                      label={`Core Subject ${idx + 1}`}
                      badge="Out of 100"
                      value={val}
                      onChange={(newVal) =>
                        setArtsMarks((prev) => {
                          const next = [...prev];
                          next[idx] = newVal;
                          return next;
                        })
                      }
                      error={artsErrors[idx]}
                    />
                  ))}
                </div>
              </>
            )}

            {activeTab === 'agriculture' && (
              <>
                <p className="mt-2 text-xs sm:text-sm text-slate">
                  Formula:{' '}
                  <strong className="text-navy">
                    {agriStream === 'purescience'
                      ? '(Botany ÷ 2) + (Zoology ÷ 2) + (Physics ÷ 2) + (Chemistry ÷ 2)'
                      : '(Mathematics ÷ 2) + (Biology ÷ 2) + (Physics ÷ 2) + (Chemistry ÷ 2)'}
                  </strong>{' '}
                  — Maximum 200.
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-ivory p-3.5">
                  <div className="flex items-start gap-2 text-xs text-navy">
                    <Info className="h-4 w-4 text-teal shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      Choose your Class 12 science stream (Bio-Maths or Pure Science without Maths).
                    </span>
                  </div>
                  <div
                    className="grid grid-cols-2 sm:inline-flex w-full sm:w-auto rounded-xl border border-border bg-surface p-0.5 text-xs font-semibold shrink-0"
                    role="group"
                    aria-label="Agriculture stream mode"
                  >
                    <button
                      type="button"
                      onClick={() => setAgriStream('biomaths')}
                      className={`min-h-[38px] px-3 py-1.5 rounded-lg cursor-pointer transition-colors ${
                        agriStream === 'biomaths' ? 'bg-teal text-surface' : 'text-slate hover:text-navy'
                      }`}
                    >
                      Bio-Maths
                    </button>
                    <button
                      type="button"
                      onClick={() => setAgriStream('purescience')}
                      className={`min-h-[38px] px-3 py-1.5 rounded-lg cursor-pointer transition-colors whitespace-nowrap ${
                        agriStream === 'purescience'
                          ? 'bg-teal text-surface'
                          : 'text-slate hover:text-navy'
                      }`}
                    >
                      Pure Science
                    </button>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {agriStream === 'biomaths' ? (
                    <>
                      <MarkInputCard
                        id="agri-maths"
                        label="Mathematics"
                        badge="÷ 2"
                        value={agriMarks.maths}
                        onChange={(val) => setAgriMarks((prev) => ({ ...prev, maths: val }))}
                        error={agriErrors.maths}
                      />
                      <MarkInputCard
                        id="agri-biology"
                        label="Biology"
                        badge="÷ 2"
                        value={agriMarks.biology}
                        onChange={(val) => setAgriMarks((prev) => ({ ...prev, biology: val }))}
                        error={agriErrors.biology}
                      />
                    </>
                  ) : (
                    <>
                      <MarkInputCard
                        id="agri-botany"
                        label="Botany"
                        badge="÷ 2"
                        value={agriMarks.botany}
                        onChange={(val) => setAgriMarks((prev) => ({ ...prev, botany: val }))}
                        error={agriErrors.botany}
                      />
                      <MarkInputCard
                        id="agri-zoology"
                        label="Zoology"
                        badge="÷ 2"
                        value={agriMarks.zoology}
                        onChange={(val) => setAgriMarks((prev) => ({ ...prev, zoology: val }))}
                        error={agriErrors.zoology}
                      />
                    </>
                  )}

                  <MarkInputCard
                    id="agri-physics"
                    label="Physics"
                    badge="÷ 2"
                    value={agriMarks.physics}
                    onChange={(val) => setAgriMarks((prev) => ({ ...prev, physics: val }))}
                    error={agriErrors.physics}
                  />
                  <MarkInputCard
                    id="agri-chemistry"
                    label="Chemistry"
                    badge="÷ 2"
                    value={agriMarks.chemistry}
                    onChange={(val) => setAgriMarks((prev) => ({ ...prev, chemistry: val }))}
                    error={agriErrors.chemistry}
                  />
                </div>
              </>
            )}

            {activeTab === 'law' && (
              <>
                <p className="mt-2 text-xs sm:text-sm text-slate">
                  Formula: <strong className="text-navy">(Total Marks Secured in All Subjects ÷ Total Maximum Marks) × 100</strong>.
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-ivory p-3.5">
                  <div className="flex items-start gap-2 text-xs text-navy">
                    <Info className="h-4 w-4 text-teal shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      Includes all main &amp; language subjects from your Class 12 mark sheet (600 for TN State Board, 500 for CBSE).
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {['600', '500'].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setLawMarks((prev) => ({ ...prev, maxTotal: preset }))}
                        className={`min-h-[34px] rounded-lg px-2.5 py-1 text-xs font-semibold cursor-pointer transition-colors ${
                          lawMarks.maxTotal === preset
                            ? 'bg-teal text-surface'
                            : 'bg-surface border border-border text-navy hover:border-teal'
                        }`}
                      >
                        Out of {preset}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-border bg-soft p-4">
                    <label
                      htmlFor="law-obtained"
                      className="flex items-center justify-between gap-2 text-sm font-bold text-navy"
                    >
                      <span>Total Marks Secured</span>
                      <span className="text-[11px] font-semibold text-teal">All Subjects</span>
                    </label>
                    <input
                      id="law-obtained"
                      type="number"
                      min="0"
                      max={Number(lawMarks.maxTotal) || 2000}
                      step="1"
                      inputMode="numeric"
                      value={lawMarks.obtained}
                      onChange={(e) =>
                        setLawMarks((prev) => ({ ...prev, obtained: e.target.value }))
                      }
                      placeholder={`0 – ${lawMarks.maxTotal || 600}`}
                      className={`mt-2.5 w-full min-h-[48px] rounded-xl border bg-surface px-4 py-2.5 text-lg font-extrabold text-navy placeholder:text-slate-light tabular-nums focus:outline-none focus:ring-2 ${
                        lawErrors.obtainedError
                          ? 'border-red-600 focus:ring-red-200'
                          : 'border-border focus:border-teal focus:ring-teal/20'
                      }`}
                    />
                    {lawErrors.obtainedError && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">
                        {lawErrors.obtainedError}
                      </p>
                    )}
                  </div>

                  <div className="rounded-2xl border border-border bg-soft p-4">
                    <label
                      htmlFor="law-max"
                      className="flex items-center justify-between gap-2 text-sm font-bold text-navy"
                    >
                      <span>Total Maximum Marks</span>
                      <span className="text-[11px] font-semibold text-teal">Board Total</span>
                    </label>
                    <input
                      id="law-max"
                      type="number"
                      min="1"
                      max="2000"
                      step="1"
                      inputMode="numeric"
                      value={lawMarks.maxTotal}
                      onChange={(e) =>
                        setLawMarks((prev) => ({ ...prev, maxTotal: e.target.value }))
                      }
                      placeholder="600"
                      className={`mt-2.5 w-full min-h-[48px] rounded-xl border bg-surface px-4 py-2.5 text-lg font-extrabold text-navy placeholder:text-slate-light tabular-nums focus:outline-none focus:ring-2 ${
                        lawErrors.maxError
                          ? 'border-red-600 focus:ring-red-200'
                          : 'border-border focus:border-teal focus:ring-teal/20'
                      }`}
                    />
                    {lawErrors.maxError && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">
                        {lawErrors.maxError}
                      </p>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-border">
            <p className="text-xs text-slate">
              {activeTab === 'law'
                ? 'Estimated percentage updates automatically once valid total marks are entered.'
                : 'Estimated result updates automatically once all required valid marks (0–100) are entered.'}
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={handleResetActive}
              className="w-full sm:w-auto"
            >
              <RotateCcw className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
              Reset
            </Button>
          </div>
        </div>

        {/* Right Midnight Navy Result Panel */}
        <div className="lg:col-span-5 rounded-3xl bg-navy p-6 sm:p-8 text-surface shadow-card flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-surface/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold">
                <Calculator className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                {resultConfig.badge}
              </span>
              <span className="text-xs font-medium text-footer-text tabular-nums">
                {resultConfig.maxLabel}
              </span>
            </div>

            <div className="mt-6 flex flex-wrap items-baseline gap-2 tabular-nums">
              <span className="font-heading text-4xl sm:text-6xl font-extrabold text-surface tracking-tight">
                {resultConfig.displayValue}
              </span>
              <span className="text-base sm:text-xl font-semibold text-footer-text">
                {resultConfig.suffix}
              </span>
            </div>

            {/* Visual Score Meter */}
            <div className="mt-5 space-y-2">
              <div className="flex justify-between text-[11px] font-semibold uppercase tracking-wider text-footer-text tabular-nums">
                <span>Score Meter</span>
                <span>{Math.round(resultConfig.meterPct)}%</span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-surface/15 p-0.5">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-teal to-gold transition-all duration-300"
                  style={{ width: `${resultConfig.meterPct}%` }}
                />
              </div>
            </div>

            {/* Breakdown */}
            <div className="mt-6 grid grid-cols-3 gap-2 rounded-2xl bg-surface/8 p-3 sm:p-4 border border-surface/10 text-center tabular-nums">
              {resultConfig.breakdown.map((item) => (
                <div key={item.label} className="min-w-0">
                  <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-footer-text truncate">
                    {item.label}
                  </p>
                  <p className="mt-1 font-heading text-sm sm:text-lg font-bold text-surface break-words">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-surface/15">
            <Button to="/book-counselling" variant="primary" size="lg" className="w-full">
              Discuss Options With Adzura
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>

      {/* Stream-Specific Official Disclaimer */}
      <div className="flex items-start gap-3 rounded-2xl border border-border border-l-4 border-l-teal bg-surface p-4 sm:p-5 text-xs sm:text-sm text-navy shadow-2xs">
        <AlertTriangle className="h-5 w-5 text-teal shrink-0 mt-0.5" aria-hidden="true" />
        <p className="font-medium leading-relaxed">{resultConfig.disclaimer}</p>
      </div>

      {/* Matching Colleges per Active Stream */}
      {activeTab === 'engineering' && (
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-teal">
                Stream Directory
              </span>
              <h3 className="mt-1 text-xl sm:text-2xl font-extrabold text-navy">
                Matching Engineering Profiles
              </h3>
              <p className="mt-1 text-sm text-slate">
                {engCutoff !== null
                  ? `Engineering profiles aligned with an estimated score of ${engCutoff} / 200 (verify official counselling eligibility).`
                  : 'Enter your Mathematics, Physics, and Chemistry marks above to explore matching engineering colleges.'}
              </p>
            </div>
            <Button to="/colleges?stream=Engineering" variant="outline" size="sm">
              Browse Engineering Colleges
            </Button>
          </div>

          {engCutoff !== null &&
            (matchingEngColleges.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {matchingEngColleges.map((college) => (
                  <CollegeCard
                    key={college.id}
                    college={college}
                    onQuickView={setSelectedCollege}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-border bg-surface p-6 text-sm text-slate">
                No listed profiles match that exact cutoff range right now, but many branches and pathways exist across Engineering and Technology. Connect with Adzura Educational Service to discuss suitable options.
              </div>
            ))}
        </section>
      )}

      {activeTab === 'paramedical' && (
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-teal">
                Stream Directory
              </span>
              <h3 className="mt-1 text-xl sm:text-2xl font-extrabold text-navy">
                Medical &amp; Nursing Profiles
              </h3>
              <p className="mt-1 text-sm text-slate">
                Explore institutions for Biology-stream pathways. Selection rules differ by paramedical course.
              </p>
            </div>
            <Button to="/colleges?stream=Medical%20and%20Nursing" variant="outline" size="sm">
              Explore Medical &amp; Nursing
            </Button>
          </div>

          {medicalColleges.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {medicalColleges.map((college) => (
                <CollegeCard
                  key={college.id}
                  college={college}
                  onQuickView={setSelectedCollege}
                />
              ))}
            </div>
          )}
        </section>
      )}

      {activeTab === 'arts-science' && (
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-teal">
                Stream Directory
              </span>
              <h3 className="mt-1 text-xl sm:text-2xl font-extrabold text-navy">
                Arts &amp; Science Profiles
              </h3>
              <p className="mt-1 text-sm text-slate">
                Explore institutions for Arts, Science, and Commerce programmes. Colleges may apply institution-specific selection rules.
              </p>
            </div>
            <Button to="/colleges?stream=Arts%20and%20Science" variant="outline" size="sm">
              Explore Arts &amp; Science
            </Button>
          </div>

          {artsColleges.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {artsColleges.map((college) => (
                <CollegeCard
                  key={college.id}
                  college={college}
                  onQuickView={setSelectedCollege}
                />
              ))}
            </div>
          )}
        </section>
      )}

      {activeTab === 'agriculture' && (
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-teal">
                Stream Directory
              </span>
              <h3 className="mt-1 text-xl sm:text-2xl font-extrabold text-navy">
                Institutions Offering Agriculture Programmes
              </h3>
              <p className="mt-1 text-sm text-slate">
                Explore institutions listing B.Sc. Agriculture and Agricultural Engineering programmes. Verify TNAU or institution counselling eligibility directly.
              </p>
            </div>
            <Button to="/colleges" variant="outline" size="sm">
              Browse All Colleges
            </Button>
          </div>

          {agriColleges.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {agriColleges.map((college) => (
                <CollegeCard
                  key={college.id}
                  college={college}
                  onQuickView={setSelectedCollege}
                />
              ))}
            </div>
          )}
        </section>
      )}

      {activeTab === 'law' && (
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-teal">
                Stream Directory
              </span>
              <h3 className="mt-1 text-xl sm:text-2xl font-extrabold text-navy">
                Law Programmes &amp; Guidance
              </h3>
              <p className="mt-1 text-sm text-slate">
                Explore listed Law institutions or connect with Adzura Educational Service to clarify TNDALU 5-year integrated LL.B. eligibility and cutoffs.
              </p>
            </div>
            <Button to="/colleges?stream=Law" variant="outline" size="sm">
              Explore Law Colleges
            </Button>
          </div>

          {lawColleges.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {lawColleges.map((college) => (
                <CollegeCard
                  key={college.id}
                  college={college}
                  onQuickView={setSelectedCollege}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-border bg-surface p-6 text-sm text-slate">
              Need guidance comparing 5-year integrated B.A. LL.B., B.B.A. LL.B., or B.Com. LL.B. colleges based on your percentage? Connect with Adzura Educational Service for personalised shortlisting.
            </div>
          )}
        </section>
      )}

      <CollegeModal
        college={selectedCollege}
        onClose={() => setSelectedCollege(null)}
      />
    </div>
  );
}
