'use client';

import Image from 'next/image';
import Link from 'next/link';
import RaaHieroglyphMatrix from '@/components/RaaHieroglyphMatrix';
import Entrance from '@/components/Entrance';
import EventLinks from '@/components/EventLinks';
import EventPageContent from '@/components/EventPageContent';
import TicketButton from '@/components/TicketButton';
import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';

const galleryImages = [
  { file: 'dramas-damas.jpeg', width: 1600, height: 1200 },
  { file: 'inese-berzina.png', width: 367, height: 267 },
  { file: 'kristiana-suksta.jpeg', width: 1647, height: 2001 },
].map(({ file, width, height }) => ({
  src: `/assets/raa-ceturtdienas-dec-17/${file}`,
  width,
  height,
}));

export default function Page() {
  const [navOpen, setNavOpen] = useState(false);
  const { t } = useLanguage();
  const event = t.program.items.raaCeturtdienasDec17;

  // Two ticket types: the Siltuma arhīvs 1:1 slot (externalLink, also used by
  // the program list and calendar) and the regular ticket (secondaryLink).
  const regularTicketButton = event.secondaryLink && (
    <a
      href={event.secondaryLink}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block px-6 py-2 border-[3px] border-[#8B0000] text-[#f5f5dc] text-lg font-bold tracking-wider rounded-full hover:bg-[#8B0000] transition"
    >
      {event.secondaryLinkText}
    </a>
  );
  const ticketButtons = (
    <div className="flex flex-wrap gap-3 justify-center">
      <TicketButton event={event} />
      {regularTicketButton}
    </div>
  );

  return (
    <div className="relative w-full min-h-screen text-[#f5f5dc]">
      <div className="fixed inset-0 -z-10">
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
        <EventPageContent event={event} titleAction={ticketButtons}>
          <p className="mt-6 text-sm opacity-80">
            {event.when} · {event.location} · {event.price}
          </p>
          <EventLinks event={event} externalIsTicket />
          {regularTicketButton && (
            <div className="flex justify-center mt-4">{regularTicketButton}</div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
            {galleryImages.map((img) => (
              <Image
                key={img.src}
                src={img.src}
                alt={event.title}
                width={img.width}
                height={img.height}
                className="w-full h-auto rounded-lg"
              />
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/raa-ceturtdienas"
              className="inline-block rounded border border-current px-4 py-2 transition-colors hover:bg-[#f5f5dc] hover:text-black"
            >
              ← {t.raaCeturtdienas.backToSeries}
            </Link>
            <Link
              href="/raa-ceturtdienas/decembris"
              className="inline-block rounded border border-current px-4 py-2 transition-colors hover:bg-[#f5f5dc] hover:text-black"
            >
              {t.raaCeturtdienas.seeMonth} →
            </Link>
          </div>
        </EventPageContent>
      </div>
    </div>
  );
}
