'use client';

import RaaHieroglyphMatrix from '@/components/RaaHieroglyphMatrix';
import Entrance from '@/components/Entrance';
import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import Image from 'next/image';
import { ProgramItem } from '@/types/program';

// Every event at which a dialogo was performed, with the rendition it hosted.
const DIALOGO_EVENTS = [
  { key: 'raaOpening', performance: 'Dialogo ad Absurdum' },
  { key: 'theatreOpening', performance: 'Dialogo ad Absurdum' },
  { key: 'kabiirijasSalons1', performance: 'Dialogo ad Absurdum' },
  { key: 'dialogoAdInfinitum', performance: 'Dialogo ad Infinitum' },
  { key: 'dialogoAdTrivialum', performance: 'Dialogo ad Trivialum' },
] as const;

/** The Dialogo series: every dialogo performance, each linking to its own page. */
export default function DialogoPage() {
  const [navOpen, setNavOpen] = useState(false);
  const { t } = useLanguage();

  const series = t.series.items.dialogo;
  const items = t.program.items as Record<string, ProgramItem>;
  const entries = DIALOGO_EVENTS.map(({ key, performance }) => ({
    performance,
    event: items[key],
  }))
    .filter((e) => e.event)
    .sort((a, b) => a.event.startDate.localeCompare(b.event.startDate));

  return (
    <div className="relative w-full min-h-screen">
      <div className="absolute inset-0 -z-20">
        <RaaHieroglyphMatrix frequency={0} initialState={0} />
      </div>

      {navOpen && (
        <div className="absolute inset-0 bg-black/70 z-30 pointer-events-auto" />
      )}

      <Entrance
        initialMenuSelection={null}
        itemArrangement={1}
        navOpen={navOpen}
        setNavOpen={setNavOpen}
      />

      <div className="relative z-10 py-20 px-4 sm:px-8 pointer-events-auto flex justify-center">
        <div className="relative max-w-4xl w-full rounded-lg shadow-lg text-[#f5f5dc]">
          <div className="absolute inset-0 bg-black rounded-lg" aria-hidden />
          <div className="relative z-10 p-6 sm:p-8">
            <h1 className="text-4xl font-bold mb-6 text-center">{series.title}</h1>
            <div className="text-justify leading-relaxed whitespace-pre-line">
              {series.description}
            </div>
            <br />
            <h2 className="text-2xl font-bold mb-4 text-center">{series.events}</h2>
            <div className="flex flex-col gap-6">
              {entries.map(({ performance, event: entry }) => (
                <div key={entry.id} className="flex flex-row gap-4 items-start">
                  <div className="w-1/4 shrink-0">
                    <a href={entry.url}>
                      <div className="relative w-full aspect-square">
                        <Image
                          src={entry.image}
                          alt={entry.title}
                          fill
                          className="object-contain"
                        />
                      </div>
                    </a>
                  </div>
                  <div className="w-3/4 flex flex-col gap-2">
                    <p className="text-xs uppercase tracking-widest opacity-60">{performance}</p>
                    <a href={entry.url} className="text-lg font-bold underline decoration-transparent hover:decoration-current">
                      {entry.title}
                    </a>
                    <p className="text-sm opacity-70">{entry.when}</p>
                    <p className="text-sm whitespace-pre-line">{entry.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
