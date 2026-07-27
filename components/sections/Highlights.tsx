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
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-8 px-6 py-5">
  
            {benefits.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 text-white transition duration-300 hover:scale-105"
              >
                <div className="h-9 w-9 rounded-full border border-white/40 flex items-center justify-center">
                  ✓
                </div>
  
                <span className="font-medium">{item}</span>
              </div>
            ))}
  
          </div>
        </section>
  
        {/* Estadísticas */}
  
        <section className="bg-white py-16">
  
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-12 md:grid-cols-4 px-6">
  
            {stats.map((item, index) => (
  
              <div
                key={item.number}
                className={`text-center ${
                  index !== stats.length - 1
                    ? "md:border-r border-neutral-200"
                    : ""
                }`}
              >
                <h3 className="text-5xl font-extrabold text-[#8D6A16]">
                  {item.number}
                </h3>
  
                <p className="mt-3 text-sm font-semibold tracking-widest text-neutral-700">
                  {item.label}
                </p>
              </div>
  
            ))}
  
          </div>
  
        </section>
      </>
    );
  }