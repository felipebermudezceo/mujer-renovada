import { BeforeAfterComparison } from "@/components/hero/BeforeAfterComparison";
import { FeatureItem } from "@/components/hero/FeatureItem";
import { TrustBar } from "@/components/hero/TrustBar";
import { Button } from "@/components/ui/Button";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

const features = [
  { icon: "results" as const, label: "Resultados comprobados" },
  { icon: "safe" as const, label: "Procedimiento seguro" },
  { icon: "recovery" as const, label: "Recuperación rápida" },
];

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-cream px-6 pb-16 pt-8 lg:px-10 lg:pb-24 lg:pt-10"
    >
      {/* Subtle background glow */}
      <div
        className="pointer-events-none absolute -right-32 top-0 h-[600px] w-[600px] rounded-full bg-pink/5 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl">
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-8 xl:gap-10">
          {/* Left column */}
          <div className="flex flex-col gap-6 lg:gap-7">
          <div className="space-y-3">
              <h1 className="text-[clamp(4rem,9vw,6.5rem)] font-extrabold uppercase leading-[0.95] tracking-tight text-gradient-title">
                Lipo
                <br />
                Láser
              </h1>

              <p className="text-base font-semibold uppercase tracking-wide text-foreground md:text-lg">
                Tu mejor versión.
                <br />
                <span className="text-pink">Sin cirugía.</span>
              </p>
            </div>

            <p className="max-w-lg text-sm leading-relaxed text-muted md:text-base">
              Moldea tu figura, elimina grasa localizada y recupera tu confianza.
            </p>

            <div className="flex items-start justify-between gap-4 sm:justify-start sm:gap-10">
              {features.map((feature) => (
                <FeatureItem
                  key={feature.label}
                  icon={feature.icon}
                  label={feature.label}
                />
              ))}
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
              <WhatsAppButton
                label="Agendar valoración por WhatsApp"
                size="lg"
                uppercase
                className="w-full sm:w-auto"
              />
              <Button
                href="#resultados"
                variant="gold"
                showArrow
                className="w-full sm:w-auto"
              >
                Ver más resultados
              </Button>
            </div>
          </div>

          {/* Right column */}
          <div className="relative flex justify-center lg:justify-end">
            <BeforeAfterComparison />
          </div>
        </div>

        {/* Floating trust bar */}
        <div className="relative z-10 -mt-8 lg:absolute lg:bottom-0 lg:left-1/2 lg:mt-0 lg:w-[calc(100%-4rem)] lg:-translate-x-1/2 lg:translate-y-1/2">
          <TrustBar />
        </div>
      </div>

      <FloatingWhatsApp />
    </section>
  );
}
