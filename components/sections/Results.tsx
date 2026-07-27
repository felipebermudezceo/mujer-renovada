"use client";
import { ComparisonCard } from "@/components/gallery/ComparisonCard";

export function Results() {
    return (
      <section
        id="resultados"
        className="py-32 bg-white"
      >
        <div className="mx-auto max-w-7xl px-6">
  
          <div className="text-center max-w-3xl mx-auto">
  
            <span className="text-pink font-semibold uppercase tracking-[0.25em]">
              Resultados Reales
            </span>
  
            <h2 className="mt-4 text-5xl font-bold text-foreground">
            Más de 200 pacientes
              <br />
              han confiado en nosotros
            </h2>
  
            <p className="mt-6 text-lg text-muted">
            Cada transformación refleja un proceso personalizado.

Conoce algunos de los resultados obtenidos por nuestras pacientes.
            </p>
            <div className="mt-16 overflow-hidden">

            <div className="flex gap-8 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide animate-scroll">

            {[
  {
    before: "/images/galeria/caso1-antes.jpg",
    after: "/images/galeria/caso1-despues.jpg",
  },
  {
    before: "/images/galeria/caso2-antes.jpg",
    after: "/images/galeria/caso2-despues.jpg",
  },
  {
    before: "/images/galeria/caso3-antes.jpg",
    after: "/images/galeria/caso3-despues.jpg",
  },
  {
    before: "/images/galeria/caso4-antes.jpg",
    after: "/images/galeria/caso4-despues.jpg",
  },
].map((caso, index) => (

  <div
    key={index}
    className="min-w-[320px] md:min-w-[420px] snap-center"
  >
    <ComparisonCard
      before={caso.before}
      after={caso.after}
    />
  </div>

))}

  </div>

</div>
  
          </div>
  
        </div>
      </section>
    );
  }