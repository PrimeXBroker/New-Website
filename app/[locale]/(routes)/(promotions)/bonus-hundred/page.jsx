import BonusWrapper from "@/our_pages/promotions/bonus-hundred/BonusWrapper";
import { createTranslator } from "next-intl";
import React from "react";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const messages = (await import(`../../../../../messages/${locale}.json`))
    .default;
  const t = createTranslator({ locale, messages });
  const url = `https://www.primexcapital.com/${locale}/bonus-hundred`;

  const imageUrl =
    locale === "ar"
      ? "https://primexcapital.s3.eu-north-1.amazonaws.com/website/100%25-bonus/hero-ar.webp"
      : "https://primexcapital.s3.eu-north-1.amazonaws.com/website/100%25-bonus/hero-en.webp";

  return {
    title: t("bonusHundred.metaData.title"),
    description: t("bonusHundred.metaData.description"),
    alternates: {
      canonical: url,
      languages: {
        en: "https://www.primexcapital.com/en/bonus-hundred",
        ar: "https://www.primexcapital.com/ar/bonus-hundred",
        ku: "https://www.primexcapital.com/ku/bonus-hundred",
        es: "https://www.primexcapital.com/es/bonus-hundred",
        ps: "https://www.primexcapital.com/ps/bonus-hundred",
        pt: "https://www.primexcapital.com/pt/bonus-hundred",
        fa: "https://www.primexcapital.com/fa/bonus-hundred",
      },
    },
    openGraph: {
      type: "website",
      locale: locale,
      url: url,
      title: t("bonusHundred.metaData.title"),
      description: t("bonusHundred.metaData.description"),
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: t("bonusHundred.metaData.title"),
        },
      ],
    },
  };
}

const page = () => {
  return <BonusWrapper />;
};

export default page;
