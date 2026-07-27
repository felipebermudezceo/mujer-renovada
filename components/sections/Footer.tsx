export function Footer() {
    return (
      <footer className="bg-[#111111] text-white">
  
        <div className="mx-auto max-w-7xl px-6 py-20">
  
          <div className="grid gap-12 lg:grid-cols-3">
  
            {/* Logo */}
  
            <div>
  
              <h3 className="text-3xl font-bold">
                Lipo Láser
              </h3>
  
              <p className="mt-5 text-white/70 leading-relaxed">
                Especialistas en procedimientos corporales con resultados
                naturales, atención personalizada y tecnología de última generación.
              </p>
  
            </div>
  
            {/* Contacto */}
  
            <div>
  
              <h4 className="text-xl font-semibold">
                Contacto
              </h4>
  
              <div className="mt-6 space-y-3 text-white/70">
  
                <p>📍 Bogotá, Colombia</p>
  
                <p>📲 +57 320 320 9356</p>
  
                <p>✉ mujerrennovadaoficial@gmail.com</p>
  
              </div>
  
            </div>
  
            {/* Redes */}
  
            <div>
  
              <h4 className="text-xl font-semibold">
                Síguenos
              </h4>
  
              <div className="mt-6 space-y-3 text-white/70">
  
                <p>Instagram</p>
  
                <p>Facebook</p>
  
                <p>WhatsApp</p>
  
              </div>
  
            </div>
  
          </div>
  
          <div className="mt-16 border-t border-white/10 pt-8 text-center text-sm text-white/50">
  
            © 2026 Clínica Mujer Renovada · Todos los derechos felipebermudezceo.
  
          </div>
  
        </div>
  
      </footer>
    );
  }