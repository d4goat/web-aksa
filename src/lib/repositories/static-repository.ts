import { z } from "zod";
import { documentsData } from "@/data/documents";
import { divisionsData } from "@/data/divisions";
import { organizationData } from "@/data/organization";
import { programsData } from "@/data/programs";
import {
  DivisionSchema,
  OrganizationPeriodSchema,
  PublicDocumentSchema,
  WorkProgramSchema,
  type Division,
  type OrganizationPeriod,
  type PublicDocument,
  type WorkProgram,
} from "@/lib/schemas/organization";
import type { IOrganizationRepository } from "./types";

export class StaticOrganizationRepository implements IOrganizationRepository {
  async getActivePeriod(): Promise<OrganizationPeriod> {
    return OrganizationPeriodSchema.parse(organizationData);
  }

  async getDivisionsWithMembers(): Promise<Division[]> {
    const parsed = z.array(DivisionSchema).parse(divisionsData);
    return parsed
      .slice()
      .sort((a, b) => a.orderIndex - b.orderIndex)
      .map((division) => ({
        ...division,
        members: division.members
          .slice()
          .sort((a, b) => a.orderIndex - b.orderIndex),
      }));
  }

  async getWorkPrograms(): Promise<WorkProgram[]> {
    return z.array(WorkProgramSchema).parse(programsData);
  }

  async getPublicDocuments(): Promise<PublicDocument[]> {
    const parsed = z.array(PublicDocumentSchema).parse(documentsData);
    return parsed.slice().sort((a, b) => {
      if (a.isFeatured !== b.isFeatured) {
        return a.isFeatured ? -1 : 1;
      }
      return b.year - a.year;
    });
  }
}
