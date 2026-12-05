import { getTranslations } from "next-intl/server";
import { Gamepad2 } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";

export default async function TrustSection() {
  const t = await getTranslations("landing");

  const features = [
    { title: t("trust1Title"), description: t("trust1Desc") },
    { title: t("trust2Title"), description: t("trust2Desc") },
    { title: t("trust3Title"), description: t("trust3Desc") },
    { title: t("trust4Title"), description: t("trust4Desc") },
  ];

  return (
    <section className="section-shell mt-24 sm:mt-32">
      <FadeIn className="mx-auto max-w-[820px] text-center">
        <p className="eyebrow">{t("trustEyebrow")}</p>
        <h2 className="font-display mt-4 text-[clamp(2.2rem,4.8vw,3.8rem)] uppercase leading-none text-white">
          {t("trustTitleA")} <span className="text-primary">{t("trustTitleB")}</span>
        </h2>
        <p className="mx-auto mt-5 max-w-[600px] text-sm leading-relaxed text-muted-foreground sm:text-base">
          {t("trustSubtitle")}
        </p>
      </FadeIn>

      <div className="relative mt-16">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 hidden items-center justify-center md:flex"
        >
          <span className="absolute size-[360px] rounded-full bg-primary/12 blur-[90px] sm:size-[460px]" />
          <Gamepad2
            className="relative size-[420px] text-white/[0.045]"
            strokeWidth={0.6}
            aria-hidden
          />
        </div>

        <div className="relative grid gap-x-20 gap-y-12 md:grid-cols-2">
          {features.map((feature, index) => (
            <FadeIn key={feature.title} delay={(index % 2) * 0.08} y={22}>
              <div className={index % 2 === 1 ? "md:pt-20" : undefined}>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-primary/70">
                  0{index + 1}
                </p>
                <h3 className="font-display mt-2 text-[clamp(1.5rem,2.4vw,2rem)] uppercase leading-none text-white">
                  {feature.title}
                </h3>
                <p className="mt-3 max-w-[40ch] text-[13px] leading-relaxed text-white/55">
                  {feature.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
