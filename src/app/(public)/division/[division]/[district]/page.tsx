import type { Metadata } from "next";
import DivisionDistrictPageContent from "@/components/modules/public/division/division-district-page-content";

interface Props {
  params: Promise<{
    division: string;
    district: string;
  }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { division, district } = await params;

  return {
    title: `${decodeURIComponent(district)} ${decodeURIComponent(division)} | সংবাদচিত্র`,
    description: `${decodeURIComponent(district)} ${decodeURIComponent(division)} বিভাগের সর্বশেষ সংবাদ ও প্রতিবেদন পড়ুন।`,
  };
}

export default async function DivisionDistrictPage({ params }: Props) {
  const { division, district } = await params;

  // `key` forces a fresh mount per location so pagination never
  // carries over from the previously visited district page.
  return (
    <DivisionDistrictPageContent
      key={`${division}-${district}`}
      division={division}
      district={district}
    />
  );
}
