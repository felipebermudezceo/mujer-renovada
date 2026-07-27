"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";

type ComparisonCardProps = {
  before: string;
  after: string;
};

export function ComparisonCard({
  before,
  after,
}: ComparisonCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);

  const updatePosition = useCallback((clientX: number) => {
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;

    setPosition(Math.min(100, Math.max(0, next)));
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl shadow-xl bg-white select-none"
      onPointerDown={(e) => {
        setDragging(true);
        updatePosition(e.clientX);
      }}
      onPointerMove={(e) => {
        if (dragging) updatePosition(e.clientX);
      }}
      onPointerUp={() => setDragging(false)}
      onPointerLeave={() => setDragging(false)}
    >
      {/* Después */}
      <Image
        src={after}
        alt="Después"
        fill
        className="object-cover"
      />

      {/* Antes */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{
          clipPath: `inset(0 ${100 - position}% 0 0)`,
        }}
      >
        <Image
          src={before}
          alt="Antes"
          fill
          className="object-cover"
        />
      </div>

      {/* Línea */}
      <div
        className="absolute top-0 bottom-0 w-1 bg-white"
        style={{ left: `${position}%` }}
      >
        <div className="absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-lg flex items-center justify-center">
          ↔
        </div>
      </div>

      {/* Etiquetas */}
      <div className="absolute left-4 top-4 rounded-full bg-black/70 px-3 py-1 text-xs font-bold text-white">
        ANTES
      </div>

      <div className="absolute right-4 top-4 rounded-full bg-pink px-3 py-1 text-xs font-bold text-white">
        DESPUÉS
      </div>
    </div>
  );
}