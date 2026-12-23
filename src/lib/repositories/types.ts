import type {
  Division,
  OrganizationPeriod,
  PublicDocument,
  WorkProgram,
} from "@/lib/schemas/organization";

export interface IOrganizationRepository {
  getActivePeriod(): Promise<OrganizationPeriod>;
  getDivisionsWithMembers(periodId?: string): Promise<Division[]>;
  getWorkPrograms(periodId?: string): Promise<WorkProgram[]>;
  getPublicDocuments(): Promise<PublicDocument[]>;
}
