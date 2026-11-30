import { redirect } from "next/navigation";
import { formatLocationUrl } from "@/lib/locations";

interface Props {
  params: Promise<{
    division: string;
    district: string;
  }>;
}

export default async function DistrictRedirectPage({ params }: Props) {
  const { division, district } = await params;
  redirect(formatLocationUrl(division, district));
}
