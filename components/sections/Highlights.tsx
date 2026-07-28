export function Highlights() {
    const benefits = [
      "Resultados Reales",
      "Anestesia",
      "Resultados Visibles",
      "Ambulatorio",
      "Mínimamente Invasivo",
    ];
  
    const stats = [
      {
        number: "+200",
        label: "PACIENTES ATENDIDAS",
      },
      {
        number: "98%",
        label: "SATISFACCIÓN",
      },
      {
        number: "+5 AÑOS",
        label: "DE EXPERIENCIA",
      },
      {
        number: "MILES",
        label: "DE CAMBIOS EXITOSOS",
      },
    ];
  
    return (
      <>
        {/* Barra Rosa */}
        <section className="bg-gradient-to-r from-[#D8688C] via-[#D66B8F] to-[#CF5C84]">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-8 sm:grid sm:grid-cols-2 lg:flex lg:flex-row lg:items-center lg:justify-between">
  
            {benefits.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 text-white transition duration-300 hover:scale-105 justify-center sm:justify-start"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/40 text-sm sm:h-9 sm:w-9">
                  ✓
                </div>
  
                <span className="text-base font-medium sm:text-lg">{item}</span>
              </div>
            ))}
  
          </div>
        </section>
  
        {/* Estadísticas */}
  
        <section className="bg-white py-10 md:py-16">
  
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 md:grid-cols-4">
  
            {stats.map((item, index) => (
  
              <div
                key={item.number}
                className={`text-center ${
                  index !== stats.length - 1
                    ? "md:border-r border-neutral-200"
                    : ""
                }`}
              >
                <h3 className="text-4xl font-extrabold leading-none text-[#8D6A16] sm:text-5xl">
                  {item.number}
                </h3>
  
                <p className="mt-2 text-xs font-semibold leading-snug tracking-wide text-neutral-700 sm:mt-3 sm:text-sm sm:tracking-widest">
                  {item.label}
                </p>
              </div>
  
            ))}
  
          </div>
  
        </section>
      </>
    );
  }