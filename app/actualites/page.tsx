import type { Metadata } from "next";
import HeroSection from "@/app/components/actualites/HeroSection";
import { buildMetadata } from "@/app/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Actualités",
  description: "Suivez les dernières nouvelles d'A'mansi : événements, nouveaux produits, partenariats et avancées de la filière laitière nigérienne.",
  socialTitle: "Actualités — A'mansi",
  socialDescription: "Les dernières nouvelles d'A'mansi : GITEX Africa, nouveaux produits, accords avec les éleveurs et bien plus.",
  path: "/actualites",
});
import ArticlesGrid from "@/app/components/actualites/ArticlesGrid";
import { articles } from "./data";

export default function ActualitesPage() {
  return (
    <div className="min-h-screen max-w-460 mx-auto bg-[#F5F0E8]">
      <HeroSection />
      <ArticlesGrid articles={articles} />
    </div>
  );
}
