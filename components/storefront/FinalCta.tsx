import { getLocale, getTranslations } from "next-intl/server";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import FacebookIcon from "@/components/FacebookIcon";
import { FadeIn } from "@/components/animations/FadeIn";
import PixelPanel from "@/components/storefront/PixelPanel";
import { buildGenericWhatsappUrl } from "@/lib/whatsapp";
import { FACEBOOK_PAGE_URL } from "@/lib/facebook";
import type { Locale } from "@/types";

export default async function FinalCta() {
  const t = await getTranslations("landing");
  const locale = ((await getLocale()) as Locale) ?? "ar";
  const whatsappHref = buildGenericWhatsappUrl(locale);

  return (
    <section className="section-shell mt-24 sm:mt-32">
      <FadeIn>
        <PixelPanel className="w-full max-w-[860px]">
          <h2 className="font-display text-[clamp(1.9rem,4vw,3rem)] uppercase leading-[0.98] text-white">
            {t("moreTitleA")}
            <br />
            {t("moreTitleB")}
          </h2>
          <p className="mx-auto mt-3 max-w-[420px] text-[13px] leading-relaxed text-white/70">
            {t("moreSubtitle")}
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            {whatsappHref && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-11 items-center gap-2 rounded-[10px] bg-white px-6 text-[13px] font-semibold text-[#000312] transition-colors hover:bg-white/90"
              >
                <MessageCircle className="size-4" aria-hidden />
                {t("moreCta")}
                <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:rotate-90" />
              </a>
            )}
            <a
              href={FACEBOOK_PAGE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-[10px] border border-white/40 px-6 text-[13px] font-semibold text-white transition-colors hover:bg-white/10"
            >
              <FacebookIcon className="size-4" aria-hidden />
              Facebook
            </a>
          </div>
        </PixelPanel>
      </FadeIn>
    </section>
  );
}
