import type { Metadata } from "next";
import { SITE } from "./constants";

// Image par défaut utilisée en preview (Facebook/WhatsApp/X...) pour toute
// page qui n'a pas d'image dédiée — sans elle, og:image est absent et le
// lien partagé n'affiche aucune vignette.
const DEFAULT_OG_IMAGE = {
  url: "/images/og-default.jpg",
  width: 1536,
  height: 1024,
  alt: "A'mansi — Laiterie Fromagerie du Niger",
};

type OgImage = { url: string; width?: number; height?: number; alt?: string };

export function buildMetadata({
  title,
  description,
  socialTitle = title,
  socialDescription = description,
  path,
  image,
  type = "website",
}: {
  title: string;
  description: string;
  socialTitle?: string;
  socialDescription?: string;
  path: string;
  image?: OgImage;
  type?: "website" | "article";
}): Metadata {
  const ogImage = image ?? DEFAULT_OG_IMAGE;
  const url = `${SITE.baseUrl}${path}`;

  return {
    title,
    description,
    openGraph: {
      title: socialTitle,
      description: socialDescription,
      url,
      type,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: socialDescription,
      images: [ogImage.url],
    },
  };
}
