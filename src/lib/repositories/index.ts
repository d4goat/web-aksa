import { StaticOrganizationRepository } from "./static-repository";
import type { IOrganizationRepository } from "./types";

/**
 * Factory export Repository Layer.
 * V1 menggunakan data statis tervalidasi Zod dari src/data/*.
 * Pada Fase 2, cukup tukar instansi ini ke DrizzleOrganizationRepository.
 */
export const organizationRepository: IOrganizationRepository =
  new StaticOrganizationRepository();
