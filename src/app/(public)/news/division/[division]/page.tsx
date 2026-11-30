import { redirect } from "next/navigation";
import { formatLocationUrl } from "@/lib/locations";

interface Props {
  params: Promise<{
    division: string;
  }>;
}

export default async function DivisionRedirectPage({ params }: Props) {
  const { division } = await params;
  redirect(formatLocationUrl(division));
}
