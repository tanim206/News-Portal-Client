import { z } from "zod";

const slugSchema = z
  .string()
  .trim()
  .min(2, "স্লাগ কমপক্ষে ২ অক্ষরের হতে হবে")
  .max(120, "স্লাগ ১২০ অক্ষরের বেশি হতে পারবে না")
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    "স্লাগে শুধুমাত্র ছোট হাতের ইংরেজি অক্ষর, সংখ্যা এবং হাইফেন (-) ব্যবহার করুন",
  );

const bengaliNameSchema = z
  .string()
  .trim()
  .min(2, "ক্যাটাগরির নাম কমপক্ষে ২ অক্ষরের হতে হবে")
  .max(100, "ক্যাটাগরির নাম ১০০ অক্ষরের বেশি হতে পারবে না")
  .regex(
    /^[\u0980-\u09FF\s\u0964\u0020-\u007E]+$/,
    "সঠিক বাংলা অথবা ইংরেজি ক্যাটাগরির নাম লিখুন",
  );

export const createCategorySchema = z.object({
  name: bengaliNameSchema,
  slug: slugSchema,
  isActive: z.boolean(),
});

export const updateCategorySchema = createCategorySchema;
