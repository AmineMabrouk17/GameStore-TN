import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { GeistSans } from "geist/font/sans";
import { Anton, Cairo } from "next/font/google";
import { hasLocale } from "use-intl";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import Toaster from "@/components/providers/Toaster";
import { SITE_NAME, getMetadataBase, localeAlternates, openGraphLocale } from "@/lib/seo";
import "../globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "800", "900"],
  variable: "--font-cairo",
  display: "swap",
});

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const ARABIC_FONT_STACK =
  'var(--font-cairo), "Noto Kufi Arabic", "Noto Sans Arabic", sans-serif';
const LATIN_FONT_STACK =
  "var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif";

type LayoutProps = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: Omit<LayoutProps, "children">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};

  const t = await getTranslations({ locale, namespace: "metadata" });
  const og = openGraphLocale(locale);

  return {
    metadataBase: getMetadataBase(),
    title: {
      default: t("title"),
      template: `%s | ${SITE_NAME}`,
    },
    description: t("description"),
    icons: {
      icon: "/logo.png",
      apple: "/logo.png",
    },
    alternates: localeAlternates(locale, "/"),
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: og.locale,
      alternateLocale: og.alternate,
      url: `/${locale}`,
      title: t("title"),
      description: t("description"),
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
    },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  const messages = await getMessages();

  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      className={`${GeistSans.variable} ${cairo.variable} ${anton.variable}`}
    >
      <body
        className="min-h-dvh bg-background text-foreground antialiased"
        style={{
          fontFamily: locale === "ar" ? ARABIC_FONT_STACK : LATIN_FONT_STACK,
        }}
      >
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Toaster locale={locale} />
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
