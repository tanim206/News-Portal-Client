import type { ICategory } from "@/types";

/**
 * Resolve a category by its slug first, then by its (Bengali) name.
 * The public API returns categories as-is, so slug casing/spacing is
 * normalised here to keep matching resilient.
 */
export function resolveCategory(
  categories: ICategory[],
  slug: string,
  name: string,
): ICategory | undefined {
  const normalizedSlug = slug.trim().toLowerCase();
  const normalizedName = name.trim();

  return (
    categories.find(
      (category) => category.slug.trim().toLowerCase() === normalizedSlug,
    ) ?? categories.find((category) => category.name.trim() === normalizedName)
  );
}
