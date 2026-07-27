"use client";

import { useState } from "react";

export function BeforeAfterComparison() {
  const [position, setPosition] = useState(50);

  return (
    <div
      className="relative h-[640px] w-full overflow-hidden rounded-[36px] shadow-2xl"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        setPosition(Math.max(0, Math.min(100, x)));
      }}
    >
      {/* Imagen Después */}
      <img
  src="/images/hero/despues.jpg"
  alt="Después"
  className="absolute inset-0 h-full w-full object-cover"
/>

      {/* Imagen Antes */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{
          width: `${position}%`,
        }}
      >
        <img
  src="/images/hero/antes.jpg"
  alt="Antes"
  className="h-full w-full object-cover"
/>
      </div>

      {/* Línea */}
      <div
        className="absolute top-0 bottom-0 w-[3px] bg-white"
        style={{ left: `${position}%` }}
      />

      {/* Botón */}
      <div
        className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2"
        style={{ left: `${position}%` }}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-xl text-xl">
          ↔
        </div>
      </div>

      {/* Etiquetas */}
      <div className="absolute top-5 left-5 bg-black text-white text-xs px-4 py-2 rounded-full font-bold tracking-widest uppercase">
        Antes
      </div>

      <div className="absolute top-5 right-5 bg-[#C56A82] text-white text-xs px-4 py-2 rounded-full font-bold tracking-widest uppercase">
        Después
      </div>
    </div>
  );
}