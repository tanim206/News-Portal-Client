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
  .url("সঠিক URL প্রদান করুন")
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
  .min(2, "স্লাগ কমপক্ষে ২ অক্ষরের হতে হবে")
  .max(200, "স্লাগ ২০০ অক্ষরের বেশি হতে পারবে না")
  .regex(
    /^[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*$/u,
    "স্লাগে শুধুমাত্র অক্ষর, সংখ্যা এবং একক হাইফেন (-) ব্যবহার করুন",
  );

const relatedArticleIdsSchema = z
  .array(z.string().uuid())
  .max(20, "সর্বোচ্চ ২০টি সম্পর্কিত সংবাদ নির্বাচন করা যাবে")
  .optional();

export const createArticleSchema = z.object({
  categoryId: z.string().uuid("অনুগ্রহ করে একটি সঠিক ক্যাটাগরি নির্বাচন করুন"),
  title: z
    .string()
    .trim()
    .min(5, "শিরোনাম কমপক্ষে ৫ অক্ষরের হতে হবে")
    .max(250, "শিরোনাম ২৫০ অক্ষরের বেশি হতে পারবে না"),
  subtitle: z
    .string()
    .trim()
    .max(300, "উপশিরোনাম ৩০০ অক্ষরের বেশি হতে পারবে না")
    .optional(),
  slug: slugSchema.optional(),

  excerpt: z
    .string()
    .trim()
    .min(10, "সংক্ষিপ্ত বিবরণ কমপক্ষে ১০ অক্ষরের হতে হবে")
    .max(500, "সংক্ষিপ্ত বিবরণ ৫০০ অক্ষরের বেশি হতে পারবে না"),
  content: z.string().min(1, "সংবাদের মূল বিষয়বস্তু লিখুন"),

  language: languageSchema,
  newsType: newsTypeSchema,
  priority: z.number().int().min(0).max(100),

  thumbnail: z.custom<File>(
    (file) => file instanceof File,
    "সংবাদের থাম্বনেইল ছবি আপলোড করুন",
  ),
  thumbnailCaption: z
    .string()
    .trim()
    .max(300, "ছবির ক্যাপশন ৩০০ অক্ষরের বেশি হতে পারবে না")
    .optional(),
  videoUrl: optionalUrlSchema,

  source: z
    .string()
    .trim()
    .max(250, "সংবাদের সূত্র ২৫০ অক্ষরের বেশি হতে পারবে না")
    .optional(),
  reporterName: z
    .string()
    .trim()
    .max(150, "প্রতিবেদকের নাম ১৫০ অক্ষরের বেশি হতে পারবে না")
    .optional(),
  editorName: z
    .string()
    .trim()
    .max(150, "সম্পাদকের নাম ১৫০ অক্ষরের বেশি হতে পারবে না")
    .optional(),
  tags: z
    .array(z.string().trim().min(1, "ট্যাগের নাম লিখুন"))
    .max(20, "সর্বোচ্চ ২০টি ট্যাগ যোগ করা যাবে")
    .default([]),

  division: z
    .string()
    .trim()
    .max(100, "বিভাগের নাম ১০০ অক্ষরের বেশি হতে পারবে না")
    .optional(),
  district: z
    .string()
    .trim()
    .max(100, "জেলার নাম ১০০ অক্ষরের বেশি হতে পারবে না")
    .optional(),
  upazila: z
    .string()
    .trim()
    .max(100, "উপজেলার নাম ১০০ অক্ষরের বেশি হতে পারবে না")
    .optional(),
  address: z
    .string()
    .trim()
    .max(250, "ঠিকানা ২৫০ অক্ষরের বেশি হতে পারবে না")
    .optional(),

  isBreaking: z.boolean().default(false),
  isFeatured: z.boolean().default(false),
  status: articleStatusSchema.default("DRAFT"),

  relatedArticleIds: relatedArticleIdsSchema,

  secondaryCategoryIds: z
    .array(z.string().uuid("সঠিক ক্যাটাগরি আইডি নির্বাচন করুন"))
    .max(20, "সর্বোচ্চ ২০টি অতিরিক্ত ক্যাটাগরি নির্বাচন করা যাবে")
    .optional(),
  socialLinks: socialLinksSchema,
});

export const updateArticleSchema = z.object({
  categoryId: z.string().uuid("সঠিক ক্যাটাগরি নির্বাচন করুন").optional(),
  title: z
    .string()
    .trim()
    .min(5, "শিরোনাম কমপক্ষে ৫ অক্ষরের হতে হবে")
    .max(250, "শিরোনাম ২৫০ অক্ষরের বেশি হতে পারবে না")
    .optional(),
  subtitle: z
    .string()
    .trim()
    .max(300, "উপশিরোনাম ৩০০ অক্ষরের বেশি হতে পারবে না")
    .nullable()
    .optional(),
  slug: slugSchema.optional(),

  excerpt: z
    .string()
    .trim()
    .min(10, "সংক্ষিপ্ত বিবরণ কমপক্ষে ১০ অক্ষরের হতে হবে")
    .max(500, "সংক্ষিপ্ত বিবরণ ৫০০ অক্ষরের বেশি হতে পারবে না")
    .optional(),
  content: z.string().min(1, "সংবাদের মূল বিষয়বস্তু লিখুন").optional(),

  language: languageSchema.optional(),
  newsType: newsTypeSchema.optional(),
  priority: z.number().int().min(0).max(100).optional(),

  thumbnail: z
    .custom<File>(
      (file) => file instanceof File,
      "সঠিক থাম্বনেইল ছবি নির্বাচন করুন",
    )
    .optional(),
  thumbnailCaption: z
    .string()
    .trim()
    .max(300, "ছবির ক্যাপশন ৩০০ অক্ষরের বেশি হতে পারবে না")
    .nullable()
    .optional(),
  videoUrl: optionalUrlSchema,

  source: z
    .string()
    .trim()
    .max(250, "সংবাদের সূত্র ২৫০ অক্ষরের বেশি হতে পারবে না")
    .nullable()
    .optional(),
  reporterName: z
    .string()
    .trim()
    .max(150, "প্রতিবেদকের নাম ১৫০ অক্ষরের বেশি হতে পারবে না")
    .nullable()
    .optional(),
  editorName: z
    .string()
    .trim()
    .max(150, "সম্পাদকের নাম ১৫০ অক্ষরের বেশি হতে পারবে না")
    .nullable()
    .optional(),
  tags: z
    .array(z.string().trim().min(1, "ট্যাগের নাম লিখুন"))
    .max(20, "সর্বোচ্চ ২০টি ট্যাগ যোগ করা যাবে")
    .optional(),

  division: z
    .string()
    .trim()
    .max(100, "বিভাগের নাম ১০০ অক্ষরের বেশি হতে পারবে না")
    .nullable()
    .optional(),
  district: z
    .string()
    .trim()
    .max(100, "জেলার নাম ১০০ অক্ষরের বেশি হতে পারবে না")
    .nullable()
    .optional(),
  upazila: z
    .string()
    .trim()
    .max(100, "উপজেলার নাম ১০০ অক্ষরের বেশি হতে পারবে না")
    .nullable()
    .optional(),
  address: z
    .string()
    .trim()
    .max(250, "ঠিকানা ২৫০ অক্ষরের বেশি হতে পারবে না")
    .nullable()
    .optional(),

  isBreaking: z.boolean().optional(),
  isFeatured: z.boolean().optional(),
  status: articleStatusSchema.optional(),

  relatedArticleIds: relatedArticleIdsSchema,

  secondaryCategoryIds: z
    .array(z.string().uuid("সঠিক ক্যাটাগরি আইডি নির্বাচন করুন"))
    .max(20, "সর্বোচ্চ ২০টি অতিরিক্ত ক্যাটাগরি নির্বাচন করা যাবে")
    .optional(),

  socialLinks: socialLinksSchema,
});

export type TCreateArticleFormValues = z.infer<typeof createArticleSchema>;
export type TUpdateArticleFormValues = z.infer<typeof updateArticleSchema>;
