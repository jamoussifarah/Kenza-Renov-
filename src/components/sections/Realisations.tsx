"use client";

import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { REALISATIONS } from "@/data/realisations";
import SectionHeading from "@/components/ui/SectionHeading";
import RealisationCard from "./RealisationCard";

export default function Realisations() {
  const track = useRef<HTMLDivElement>(null);

  const scroll = (direction: 1 | -1) => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    el.scrollBy({ left: direction * (card.offsetWidth + 24), behavior: "smooth" });
  };

  const button =
    "flex h-12 w-12 items-center justify-center rounded-full border border-paper/30 text-paper transition-colors hover:border-gold hover:text-gold";

  return (
    <section id="realisations" className="relative bg-ink py-28 md:py-36">
      <div className="container-kr">
        <SectionHeading
          eyebrow="Nos réalisations"
          title="Quelques-uns de nos projets, la même exigence de précision"
          description="Un aperçu parmi nos nombreux chantiers menés à Paris et en Île-de-France : appartements, duplex et rénovations complètes, du gros œuvre aux finitions."
          invert
        />

        <div className="mt-10 flex justify-end gap-3">
          <button type="button" onClick={() => scroll(-1)} aria-label="Projet précédent" data-cursor-hover className={button}>
            <ArrowLeft size={18} />
          </button>
          <button type="button" onClick={() => scroll(1)} aria-label="Projet suivant" data-cursor-hover className={button}>
            <ArrowRight size={18} />
          </button>
        </div>

        <div
          ref={track}
          className="mt-6 flex snap-x snap-mandatory gap-6 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {REALISATIONS.map((r, i) => (
            <div key={r.slug} className="w-[80%] shrink-0 snap-start sm:w-[45%] lg:w-[27%]">
              <RealisationCard realisation={r} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}