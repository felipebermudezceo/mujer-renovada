export function Offer() {
    const includes = [
      "🩺 Valoración médica especializada",
      "🧪 Exámenes médicos",
      "🥗 Consulta con nutrición",
      "💊 Control medico",
      "👗 Faja postoperatoria",
      "❤️ 10 Masajes Post",
    ];
  
    return (
        <section
        id="promocion"
        className="bg-[#F8F5F2] py-24"
      >
        <div className="mx-auto max-w-7xl px-6">
  
          <div className="rounded-[36px] bg-gradient-to-r from-[#D96C8F] via-[#E68DA9] to-[#D96C8F] p-10 lg:p-14 shadow-2xl">
  
            <div className="grid gap-12 lg:grid-cols-2 items-center">
  
              {/* Lado izquierdo */}
              <div>
                <span className="inline-block rounded-full bg-white/20 px-4 py-2 text-sm font-bold uppercase tracking-widest text-white">
                  Promoción especial de Agosto
                </span>
  
                <h2 className="mt-6 text-5xl lg:text-6xl font-black text-white">
                  20% DE DESCUENTO
                </h2>
  
                <p className="mt-3 text-2xl font-semibold text-white">
  Solo 10 cupos disponibles
</p>

<div className="mt-8">

  <p className="text-white/70 line-through text-2xl">
    Antes $6.000.000
  </p>

  <p className="mt-2 text-5xl font-black text-white">
    Ahora $4.800.000
  </p>

</div>
  
                <p className="mt-6 text-lg text-white/90 leading-relaxed">
                  Aprovecha esta promoción y transforma tu figura con un tratamiento
                  completo acompañado por profesionales especializados.
                  <div className="mt-10">

                  <div className="h-3 w-full overflow-hidden rounded-full bg-white/30">

                  <div
  className="loading-offer h-full rounded-full bg-gradient-to-r from-green-400 via-lime-300 to-green-500"
  style={{ width: "65%" }}
></div>

</div>

  <p className="mt-3 text-sm font-semibold text-white">
    8 de 10 cupos ya fueron reservados
  </p>

</div>
                </p>
              </div>
  
              {/* Lado derecho */}
              <div className="rounded-3xl bg-white p-8 shadow-xl">
  
                <h3 className="text-2xl font-bold mb-6">
                  Tu tratamiento incluye:
                </h3>
  
                <div className="space-y-4">
                  {includes.map((item) => (
                    <div
                    key={item}
                    className="flex items-center gap-4 rounded-2xl border border-[#F0E7E1] bg-[#FCFAF8] px-5 py-4 transition hover:shadow-md"
                  >
                  
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-pink-100 text-xl">
                      ✨
                    </div>
                  
                    <span className="font-medium text-lg">
                      {item}
                    </span>
                  
                  </div>
                  ))}
                </div>
  
                <a
  href="https://wa.me/573203209356?text=Hola,%20vi%20la%20promoción%20del%2020%25%20de%20descuento%20para%20la%20Lipo%20Láser%20y%20quiero%20agendar%20mi%20valoración."
  target="_blank"
  rel="noopener noreferrer"
  className="mt-8 flex w-full items-center justify-center rounded-full bg-black py-5 text-lg font-bold text-white transition-all duration-300 hover:bg-[#C56A82] hover:shadow-lg"
>
  QUIERO MI DESCUENTO
</a>
  
              </div>
  
            </div>
  
          </div>
  
        </div>
      </section>
    );
  }