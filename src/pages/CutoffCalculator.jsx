import { ArrowRight } from 'lucide-react';
import { CutoffCalculator as CutoffCalculatorWidget } from '../components/calculator/CutoffCalculator';
import { Button } from '../components/common/Button';
import { CTASection } from '../components/common/CTASection';
import { DarkHeroShell } from '../components/common/DarkHeroShell';
import { Reveal } from '../components/common/Reveal';
import { MEDIA_ASSETS } from '../config/media';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function CutoffCalculator() {
  useDocumentMeta({
    title: 'Cutoff & Percentage Calculator',
    description:
      'Estimate your TNEA Engineering cutoff, Paramedical cutoff, Arts & Science percentage, Agriculture cutoff, and 5-year Law admission percentage using your Class 12 marks.',
    canonicalPath: '/cutoff-calculator',
  });

  return (
    <>
      {/* Centered Dark Photo Hero */}
      <DarkHeroShell
        imageAsset={MEDIA_ASSETS.studyLibrary}
        leftContent={
          <>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F5B942]">
              CUTOFF &amp; PERCENTAGE CALCULATOR
            </p>

            <h1 className="mt-3 font-heading text-[30px] sm:text-[42px] lg:text-[52px] font-extrabold leading-[1.1] tracking-tight text-white">
              Calculate Your Cutoff.{' '}
              <span className="text-[#F5B942]">Plan Your Options.</span>
            </h1>

            <p className="mt-4 mx-auto max-w-2xl text-[15px] sm:text-lg text-[#E2E8EE] leading-relaxed">
              Estimate your Engineering, Paramedical, Arts &amp; Science, Agriculture, and Law cutoffs or percentages using your Class 12 marks.
            </p>

            <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
              <Button
                href="#calculator-tool"
                size="lg"
                className="w-full sm:w-auto !bg-[#F5B942] !text-[#0F1F3D] hover:!bg-[#f7c55f]"
              >
                Start Calculating
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                to="/colleges"
                variant="outline"
                size="lg"
                className="w-full sm:w-auto !border-white/80 !bg-transparent !text-white hover:!bg-white hover:!text-[#0F1F3D] hover:!border-white"
              >
                Explore Colleges
              </Button>
            </div>
          </>
        }
      />

      <section id="calculator-tool" className="bg-soft py-12 sm:py-16 lg:py-20 scroll-mt-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <CutoffCalculatorWidget />
          </Reveal>
        </div>
      </section>

      <CTASection
        bgClass="bg-surface"
        title="Need Help Interpreting Your Estimated Score?"
        description="Discuss your Class 12 marks, preferred branches, and college options directly with Vijay, M.Sc., B.Ed. at Adzura Educational Service."
      />
    </>
  );
}
