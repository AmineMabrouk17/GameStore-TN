import { getTranslations } from "next-intl/server";
import { KeyRound, MessageCircle, Wallet } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";

export default async function HowItWorks() {
  const t = await getTranslations("howItWorks");

  const steps = [
    { icon: KeyRound, title: t("step1Title"), desc: t("step1Desc") },
    { icon: MessageCircle, title: t("step2Title"), desc: t("step2Desc") },
    { icon: Wallet, title: t("step3Title"), desc: t("step3Desc") },
  ];

  return (
    <section
      id="how-it-works"
      className="mt-24 scroll-mt-24 bg-primary py-20 sm:mt-32 sm:py-28"
    >
      <div className="section-shell">
        <FadeIn>
          <div className="text-center">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/55">
              {t("eyebrow")}
            </p>
            <h2 className="font-display mt-4 text-[clamp(2.2rem,4.8vw,3.8rem)] uppercase leading-[0.98] text-white">
              {t("headingA")}
              <br />
              <span className="text-white/55">{t("headingB")}</span>
            </h2>
          </div>
        </FadeIn>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => (
            <FadeIn key={step.title} delay={index * 0.1} y={26}>
              <div className="group relative flex h-full flex-col overflow-hidden rounded-[20px] bg-white/10 p-7 backdrop-blur-sm transition-colors hover:bg-white/[0.14]">
                <span className="font-display text-[2.4rem] leading-none text-white">
                  0{index + 1}
                </span>

                <div className="relative mt-10 flex h-[120px] items-center justify-center">
                  <div
                    aria-hidden
                    className="absolute size-28 rounded-full bg-white/10 blur-2xl transition-transform duration-500 group-hover:scale-125"
                  />
                  <step.icon
                    className="relative size-20 text-white transition-transform duration-500 group-hover:-translate-y-1.5"
                    strokeWidth={1.1}
                    aria-hidden
                  />
                </div>

                <h3 className="font-display mt-7 text-[1.55rem] uppercase leading-none text-white">
                  {step.title}
                </h3>
                <p className="mt-3 text-[13px] leading-relaxed text-white/65">
                  {step.desc}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
