import { getPublicPortfolioSnapshot } from "@/lib/portfolio-data";
import { PortfolioExperience } from "@/components/portfolio/PortfolioExperience";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const snapshot = await getPublicPortfolioSnapshot();
  return <PortfolioExperience snapshot={snapshot} />;
}
