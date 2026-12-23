import { z } from "zod";

export const DivisionCodeSchema = z.enum([
  "INTI",
  "BPH",
  "PSDM",
  "RISTEK",
  "HUMAS",
  "KEWIRAUSAHAAN",
  "MEDKOMINFO",
]);

export type DivisionCode = z.infer<typeof DivisionCodeSchema>;

export const MemberSchema = z.object({
  id: z.string(),
  fullName: z.string().min(1),
  roleTitle: z.string().min(1),
  divisionCode: DivisionCodeSchema,
  cohort: z.string().optional(),
  orderIndex: z.number().int().nonnegative(),
  photoUrl: z.string().url().optional(),
  isPlaceholder: z.boolean().default(false),
});

export type Member = z.infer<typeof MemberSchema>;

export const DivisionSchema = z.object({
  id: z.string(),
  code: DivisionCodeSchema,
  name: z.string().min(1),
  shortName: z.string().min(1),
  summary: z.string().min(1),
  focusAreas: z.array(z.string()).min(1),
  themeVariant: z.enum(["light", "dark", "blue"]),
  orderIndex: z.number().int().nonnegative(),
  members: z.array(MemberSchema),
});

export type Division = z.infer<typeof DivisionSchema>;

export const MissionItemSchema = z.object({
  id: z.string(),
  number: z.number().int().min(1).max(5),
  title: z.string().min(1),
  statement: z.string().min(1),
  exampleProgramTitle: z.string().min(1),
  exampleProgramDetail: z.string().min(1),
  relatedDivisions: z.array(DivisionCodeSchema),
});

export type MissionItem = z.infer<typeof MissionItemSchema>;

export const WorkProgramSchema = z.object({
  id: z.string(),
  title: z.string().min(1),
  divisionCode: DivisionCodeSchema,
  missionNumber: z.number().int().min(1).max(5),
  summary: z.string().min(1),
  targetAudience: z.string().min(1),
  scheduleLabel: z.string().min(1),
  status: z.enum(["terjadwal", "berlangsung", "selesai"]),
  highlightVariant: z.enum(["light", "dark"]),
  partners: z.array(z.string()).optional(),
});

export type WorkProgram = z.infer<typeof WorkProgramSchema>;

export const PublicDocumentSchema = z.object({
  id: z.string(),
  title: z.string().min(1),
  category: z.enum(["rekrutmen", "organisasi", "transparansi"]),
  year: z.number().int(),
  description: z.string().min(1),
  fileUrl: z.string().min(1),
  fileFormat: z.literal("PDF"),
  fileSizeLabel: z.string().min(1),
  publishedDate: z.string().min(1),
  isFeatured: z.boolean().default(false),
  isPlaceholderFile: z.boolean().default(false),
});

export type PublicDocument = z.infer<typeof PublicDocumentSchema>;

export const SocialLinkSchema = z.object({
  platform: z.enum(["instagram", "linkedin", "youtube", "email"]),
  label: z.string().min(1),
  handle: z.string().min(1),
  url: z.string().url(),
  isPlaceholder: z.boolean().default(false),
});

export type SocialLink = z.infer<typeof SocialLinkSchema>;

export const OrganizationPeriodSchema = z.object({
  id: z.string(),
  periodLabel: z.string().min(1),
  organizationName: z.string().min(1),
  shortName: z.string().min(1),
  universityName: z.string().min(1),
  vision: z.string().min(1),
  missions: z.array(MissionItemSchema).length(5),
  aspirationFormUrl: z.string().url(),
  aspirationFormIsPlaceholder: z.boolean().default(true),
  aspirationScheduleNote: z.string().min(1),
  socialLinks: z.array(SocialLinkSchema).min(1),
});

export type OrganizationPeriod = z.infer<typeof OrganizationPeriodSchema>;
