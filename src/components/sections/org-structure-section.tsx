import { OrgStructureInteractive } from "./org-structure-interactive";
import type { Division } from "@/lib/schemas/organization";

interface OrgStructureSectionProps {
  divisions: Division[];
  periodLabel: string;
  hasError?: boolean;
}

export function OrgStructureSection({
  divisions,
  periodLabel,
  hasError = false,
}: OrgStructureSectionProps) {
  return (
    <section
      id="kepengurusan"
      aria-label="Bagan Kepengurusan HMSI Undika"
      className="border-y-2 border-[#191A23] bg-[#EAE8E1]/50"
    >
      <OrgStructureInteractive
        divisions={divisions}
        periodLabel={periodLabel}
        hasError={hasError}
      />
    </section>
  );
}
