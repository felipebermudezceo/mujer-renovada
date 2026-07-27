"use client";

import { ComparisonCard } from "@/components/gallery/ComparisonCard";

export function MoreResults() {
  return (
    <section
  id="mas-resultados"
  className="bg-white py-28"
>

      <div className="mx-auto max-w-7xl px-6">

        <h2 className="text-4xl font-bold text-center mb-16">
          Más Resultados
        </h2>

        <div className="grid gap-6 md:grid-cols-3">

        <ComparisonCard
  before="/images/galeria/caso1-antes.jpg"
  after="/images/galeria/caso1-despues.jpg"
/>

<ComparisonCard
  before="/images/galeria/caso2-antes.jpg"
  after="/images/galeria/caso2-despues.jpg"
/>

<ComparisonCard
  before="/images/galeria/caso3-antes.jpg"
  after="/images/galeria/caso3-despues.jpg"
/>

<ComparisonCard
  before="/images/galeria/caso4-antes.jpg"
  after="/images/galeria/caso4-despues.jpg"
/>

<ComparisonCard
  before="/images/galeria/caso1-antes.jpg"
  after="/images/galeria/caso1-despues.jpg"
/>

<ComparisonCard
  before="/images/galeria/caso2-antes.jpg"
  after="/images/galeria/caso2-despues.jpg"
/>

        </div>

      </div>

    </section>
  );
}