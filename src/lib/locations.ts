import rawLocations from "@/data/bangladesh-locations.json";

export interface IDistrict {
  id: string;
  name: string;
  nameBn: string;
}

export interface IDivision {
  id: string;
  name: string;
  nameBn: string;
  districts: IDistrict[];
}

export interface IBangladeshLocations {
  country: {
    code: string;
    name: string;
    nameBn: string;
  };
  divisions: IDivision[];
}

export const bangladeshLocations = rawLocations as IBangladeshLocations;

export function slugifyLocation(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9\u0980-\u09FF]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getAllDivisions(): IDivision[] {
  return bangladeshLocations.divisions;
}

export function findDivision(
  identifier?: string | null,
): IDivision | undefined {
  if (!identifier) return undefined;
  const target = identifier.trim().toLowerCase();
  const targetSlug = slugifyLocation(identifier);

  return bangladeshLocations.divisions.find((division) => {
    return (
      division.name.toLowerCase() === target ||
      slugifyLocation(division.name) === targetSlug ||
      division.nameBn === identifier.trim() ||
      division.id.toLowerCase() === target
    );
  });
}

export function findDistrict(
  division: IDivision,
  identifier?: string | null,
): IDistrict | undefined {
  if (!identifier) return undefined;
  const target = identifier.trim().toLowerCase();
  const targetSlug = slugifyLocation(identifier);

  return division.districts.find((district) => {
    return (
      district.name.toLowerCase() === target ||
      slugifyLocation(district.name) === targetSlug ||
      district.nameBn === identifier.trim() ||
      district.id.toLowerCase() === target
    );
  });
}

export function findDistrictGlobal(
  identifier?: string | null,
): { division: IDivision; district: IDistrict } | undefined {
  if (!identifier) return undefined;

  for (const division of bangladeshLocations.divisions) {
    const district = findDistrict(division, identifier);
    if (district) {
      return { division, district };
    }
  }

  return undefined;
}

export function formatLocationUrl(
  divisionName?: string | null,
  districtName?: string | null,
): string {
  if (!divisionName) {
    return "/bangladesh";
  }

  const divisionSlug = slugifyLocation(divisionName);

  if (!districtName) {
    return `/bangladesh/${encodeURIComponent(divisionSlug)}`;
  }

  const districtSlug = slugifyLocation(districtName);
  return `/bangladesh/${encodeURIComponent(divisionSlug)}/${encodeURIComponent(districtSlug)}`;
}
