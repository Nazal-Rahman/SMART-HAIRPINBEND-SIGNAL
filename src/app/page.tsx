import { PreHeader } from '@/components/landing/pre-header';
import { Navbar } from '@/components/landing/navbar';
import { HeroSection } from '@/components/landing/hero-section';
import { ProblemSection } from '@/components/landing/problem-section';
import { OriginStorySection } from '@/components/landing/origin-story-section';
import { AdvancedSystemSection } from '@/components/landing/advanced-system-section';
import { ArchitectureSection } from '@/components/landing/architecture-section';
import { ComponentTimelineSection } from '@/components/landing/component-timeline-section';
import { ProblemsSolutionsSection } from '@/components/landing/problems-solutions-section';
import { UseCasesSection } from '@/components/landing/use-cases-section';
import { AiInvolvementSection } from '@/components/landing/ai-involvement-section';
import { ImplementationSection } from '@/components/landing/implementation-section';
import { CallToActionSection } from '@/components/landing/call-to-action-section';
import { DashboardSection } from '@/components/landing/dashboard-section';
import { TeamSection } from '@/components/landing/team-section';
import { Footer } from '@/components/landing/footer';
import { AiSummaryTool } from '@/components/ai/ai-summary-tool';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[hsl(var(--bg-void))]">
      <PreHeader />
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ProblemSection />
        <OriginStorySection />
        <AdvancedSystemSection />
        <ArchitectureSection />
        <ComponentTimelineSection />
        <ProblemsSolutionsSection />
        <UseCasesSection />
        <AiInvolvementSection />
        <ImplementationSection />
        <CallToActionSection />
        <DashboardSection />
        <TeamSection />
      </main>
      <Footer />
      <AiSummaryTool />
    </div>
  );
}
