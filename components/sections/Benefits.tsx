const benefits = [
    {
      title: "Valoración presencial",
      description: "Recibe una evaluación personalizada para definir el tratamiento ideal para ti.",
    },
    {
      title: "Recuperación rápida",
      description: "Continúa con tus actividades en poco tiempo.",
    },
    {
      title: "Resultados naturales",
      description: "Cada tratamiento se adapta a tus objetivos y características.",
    },
    {
      title: "Tecnología avanzada",
      description: "Equipos modernos y procedimientos seguros.",
    },
  ];
  
  export function Benefits() {
    return (
      <section className="bg-white py-28">
        <div className="mx-auto max-w-7xl px-6">
  
          <div className="mb-20 text-center">
  
            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-pink">
              Beneficios
            </span>
  
            <h2 className="mt-5 text-5xl font-bold">
              ¿Por qué elegir
              <br />
              Lipo Láser?
            </h2>
  
          </div>
  
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
  
            {benefits.map((benefit) => (
  
              <div
                key={benefit.title}
                className="rounded-3xl border border-neutral-200 p-8 transition hover:-translate-y-2 hover:shadow-xl"
              >
  
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-pink text-3xl text-white">
                  ✓
                </div>
  
                <h3 className="text-2xl font-bold">
                  {benefit.title}
                </h3>
  
                <p className="mt-4 text-gray-500 leading-7">
                  {benefit.description}
                </p>
  
              </div>
  
            ))}
  
          </div>
  
        </div>
      </section>
    );
  }