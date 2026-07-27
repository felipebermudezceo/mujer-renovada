export function Process() {
    const steps = [
      {
        number: "01",
        title: "Valoración médica",
        description:
          "Analizamos tu caso y diseñamos un tratamiento personalizado según tus objetivos.",
      },
      {
        number: "02",
        title: "Procedimiento",
        description:
          "Realizamos tu lipo láser con un equipo médico especializado, siguiendo protocolos de seguridad y un acompañamiento profesional durante todo el proceso.",
      },
      {
        number: "03",
        title: "Resultados",
        description:
          "Los cambios comienzan a apreciarse desde el procedimiento y continúan mejorando con el paso de las semanas, siguiendo las recomendaciones del equipo médico.",
      },
    ];
  
    return (
      <section id="proceso" className="bg-[#F8F5F2] py-28">
        <div className="mx-auto max-w-7xl px-6">
  
          <div className="mx-auto mb-20 max-w-3xl text-center">
  
            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-pink">
              ¿Cómo funciona?
            </span>
  
            <h2 className="mt-5 text-5xl font-bold leading-tight">
              Tu transformación
              <br />
              en solo 3 pasos
            </h2>
  
          </div>
  
          <div className="grid gap-8 md:grid-cols-3">
  
            {steps.map((step) => (
  
              <div
                key={step.number}
                className="rounded-3xl bg-white p-10 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
              >
  
                <span className="text-5xl font-black text-pink/20">
                  {step.number}
                </span>
  
                <h3 className="mt-8 text-2xl font-bold">
                  {step.title}
                </h3>
  
                <p className="mt-5 leading-7 text-gray-500">
                  {step.description}
                </p>
  
              </div>
  
            ))}
  
          </div>
  
        </div>
      </section>
    );
  }