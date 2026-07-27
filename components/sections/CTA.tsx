import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function CTA() {
  return (
    <section className="bg-pink py-16">

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-8 lg:grid-cols-3">

        {/* Título */}

        <h2 className="text-5xl font-bold leading-tight text-white">

          ¿Lista para tu
          <br />
          transformación?

        </h2>

        {/* Texto */}

        <p className="text-lg leading-relaxed text-white/90">

          Agenda tu valoración y descubre cómo podemos ayudarte
          a conseguir la figura que deseas con un tratamiento
          personalizado y seguro.

        </p>

        {/* Botón */}

        <div className="flex justify-center lg:justify-end">

          <WhatsAppButton
            label="Agendar por WhatsApp"
            size="lg"
            uppercase
            className="min-w-[320px] justify-center text-lg py-5"
          />

        </div>

      </div>

    </section>
  );
}