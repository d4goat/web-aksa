import { organizationRepository } from "@/lib/repositories";
import { organizationData } from "@/data/organization";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/sections/hero-section";
import { DivisionStrip } from "@/components/sections/division-strip";
import { VisionMissionSection } from "@/components/sections/vision-mission-section";
import { OrgStructureSection } from "@/components/sections/org-structure-section";
import { ProgramsSection } from "@/components/sections/programs-section";
import { AspirationSection } from "@/components/sections/aspiration-section";
import { DocumentsSection } from "@/components/sections/documents-section";

export default async function HomePage() {
  let period = organizationData;
  let divisionsError = false;
  let programsError = false;
  let documentsError = false;

  try {
    period = await organizationRepository.getActivePeriod();
  } catch {
    period = organizationData;
  }

  let divisions: Awaited<
    ReturnType<typeof organizationRepository.getDivisionsWithMembers>
  > = [];
  try {
    divisions = await organizationRepository.getDivisionsWithMembers(period.id);
  } catch {
    divisionsError = true;
  }

  let programs: Awaited<
    ReturnType<typeof organizationRepository.getWorkPrograms>
  > = [];
  try {
    programs = await organizationRepository.getWorkPrograms(period.id);
  } catch {
    programsError = true;
  }

  let documents: Awaited<
    ReturnType<typeof organizationRepository.getPublicDocuments>
  > = [];
  try {
    documents = await organizationRepository.getPublicDocuments();
  } catch {
    documentsError = true;
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F6F2] text-[#191A23]">
      <Navbar />

      <main className="flex-1">
        <HeroSection
          organizationName={period.organizationName}
          universityName={period.universityName}
          periodLabel={period.periodLabel}
        />

        <DivisionStrip />

        <VisionMissionSection
          vision={period.vision}
          missions={period.missions}
        />

        <OrgStructureSection
          divisions={divisions}
          periodLabel={period.periodLabel}
          hasError={divisionsError}
        />

        <ProgramsSection programs={programs} hasError={programsError} />

        <AspirationSection
          formUrl={period.aspirationFormUrl}
          isPlaceholder={period.aspirationFormIsPlaceholder}
          scheduleNote={period.aspirationScheduleNote}
          socialLinks={period.socialLinks}
        />

        <DocumentsSection documents={documents} hasError={documentsError} />
      </main>

      <Footer
        organizationName={period.organizationName}
        universityName={period.universityName}
        periodLabel={period.periodLabel}
        socialLinks={period.socialLinks}
      />
    </div>
  );
}
