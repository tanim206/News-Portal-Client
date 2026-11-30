import { z } from "zod";

const articleStatusSchema = z.enum([
  "DRAFT",
  "PENDING",
  "PUBLISHED",
  "ARCHIVED",
]);

const newsTypeSchema = z.enum([
  "REGULAR",
  "BREAKING",
  "FEATURE",
  "ANALYSIS",
  "INTERVIEW",
  "REPORT",
  "PHOTO",
  "VIDEO",
]);

const languageSchema = z.enum(["bn", "en"]);

const optionalUrlSchema = z
  .string()
  .trim()
  .url("Enter a valid URL")
  .optional()
  .or(z.literal(""));

const optionalSocialStringSchema = z
  .string()
  .trim()
  .optional()
  .or(z.literal(""));

export const socialLinksSchema = z
  .object({
    facebook: optionalSocialStringSchema,
    youtube: optionalSocialStringSchema,
    twitter: optionalSocialStringSchema,
    instagram: optionalSocialStringSchema,
  })
  .optional()
  .nullable();

const slugSchema = z
  .string()
  .trim()
  .min(2, "Slug must be at least 2 characters")
  .max(200)
  .regex(
    /^[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*$/u,
    "Use letters, numbers and single hyphens only",
  );

const gallerySchema = z.array(z.string().trim().url()).max(30).optional();

const relatedArticleIdsSchema = z
  .array(z.string().uuid())
  .max(20)
  .optional();

export const createArticleSchema = z.object({
  categoryId: z.string().uuid("Please select a valid category"),
  title: z
    .string()
    .trim()
    .min(5, "Title must be at least 5 characters")
    .max(250, "Title must not exceed 250 characters"),
  subtitle: z.string().trim().max(300).optional(),
  slug: slugSchema.optional(),

  excerpt: z
    .string()
    .trim()
    .min(10, "Excerpt must be at least 10 characters")
    .max(500, "Excerpt must not exceed 500 characters"),
  content: z.string().min(1, "Article content is required"),

  language: languageSchema,
  newsType: newsTypeSchema,
  priority: z.number().int().min(0).max(100),

  thumbnail: z.custom<File>(
    (file) => file instanceof File,
    "Article thumbnail is required",
  ),
  thumbnailCaption: z.string().trim().max(300).optional(),
  gallery: gallerySchema,
  videoUrl: optionalUrlSchema,

  source: z.string().trim().max(250).optional(),
  reporterName: z.string().trim().max(150).optional(),
  editorName: z.string().trim().max(150).optional(),
  tags: z.array(z.string().trim().min(1)).max(20).default([]),

  division: z.string().trim().max(100).optional(),
  district: z.string().trim().max(100).optional(),
  upazila: z.string().trim().max(100).optional(),
  address: z.string().trim().max(250).optional(),

  isBreaking: z.boolean().default(false),
  isFeatured: z.boolean().default(false),
  status: articleStatusSchema.default("DRAFT"),

  relatedArticleIds: relatedArticleIdsSchema,

  secondaryCategoryIds: z
    .array(z.string().uuid("Invalid category ID"))
    .max(20)
    .optional(),
  socialLinks: socialLinksSchema,
});

export const updateArticleSchema = z.object({
  categoryId: z.string().uuid().optional(),
  title: z.string().trim().min(5).max(250).optional(),
  subtitle: z.string().trim().max(300).nullable().optional(),
  slug: slugSchema.optional(),

  excerpt: z.string().trim().min(10).max(500).optional(),
  content: z.string().min(1).optional(),

  language: languageSchema.optional(),
  newsType: newsTypeSchema.optional(),
  priority: z.number().int().min(0).max(100).optional(),

  thumbnail: z
    .custom<File>((file) => file instanceof File, "Invalid thumbnail file")
    .optional(),
  thumbnailCaption: z.string().trim().max(300).nullable().optional(),
  gallery: gallerySchema,
  videoUrl: optionalUrlSchema,

  source: z.string().trim().max(250).nullable().optional(),
  reporterName: z.string().trim().max(150).nullable().optional(),
  editorName: z.string().trim().max(150).nullable().optional(),
  tags: z.array(z.string().trim().min(1)).max(20).optional(),

  division: z.string().trim().max(100).nullable().optional(),
  district: z.string().trim().max(100).nullable().optional(),
  upazila: z.string().trim().max(100).nullable().optional(),
  address: z.string().trim().max(250).nullable().optional(),

  isBreaking: z.boolean().optional(),
  isFeatured: z.boolean().optional(),
  status: articleStatusSchema.optional(),

  relatedArticleIds: relatedArticleIdsSchema,

  secondaryCategoryIds: z
    .array(z.string().uuid("Invalid category ID"))
    .max(20)
    .optional(),

  socialLinks: socialLinksSchema,
});

export type TCreateArticleFormValues = z.infer<typeof createArticleSchema>;
export type TUpdateArticleFormValues = z.infer<typeof updateArticleSchema>;
