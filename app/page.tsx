import { Header } from "@/components/Header";
import { Hero } from "@/components/sections/Hero";
import { Results } from "@/components/sections/Results";
import { Process } from "@/components/sections/Process";
import { Benefits } from "@/components/sections/Benefits";
import { Highlights } from "../components/sections/Highlights";
import { MoreResults } from "../components/sections/MoreResults";
import { CTA } from "@/components/sections/CTA";
import { Offer } from "@/components/sections/Offer";
import { Footer } from "@/components/sections/Footer";
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Highlights />
        <Results />
        <Process />
        <Offer />
        <Benefits />
        <MoreResults />
        <CTA />
        <Footer />
      </main>
    </>
  );
}
