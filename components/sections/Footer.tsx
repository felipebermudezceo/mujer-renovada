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

  <a
    href="https://www.instagram.com/mujerrenovadaoficial/"
    target="_blank"
    rel="noopener noreferrer"
    className="block transition-colors hover:text-pink"
  >
    Instagram
  </a>

  <a
    href="https://www.facebook.com/mujerrenovadaoficial"
    target="_blank"
    rel="noopener noreferrer"
    className="block transition-colors hover:text-pink"
  >
    Facebook
  </a>

  <a
    href="https://wa.me/573203209356"
    target="_blank"
    rel="noopener noreferrer"
    className="block transition-colors hover:text-pink"
  >
    WhatsApp
  </a>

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