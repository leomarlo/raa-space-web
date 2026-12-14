'use client';

import PersonCard from '@/components/PersonCard';
import { useLanguage } from '@/context/LanguageContext';
import Person from '@/types/person';

const GROUPS = ['core', 'affiliated'] as const;

// Team cards split into the core team and affiliated people.
export default function TeamSections() {
  const { t } = useLanguage();
  const people: Person[] = Object.values(t.team);

  return (
    <>
      {GROUPS.map((group) => {
        const members = people.filter((p) => (p.group ?? 'core') === group);
        if (!members.length) return null;
        return (
          <section key={group} className="mb-10">
            <h3 className="text-2xl font-bold text-[#f5f5dc] mb-6">{t.teamGroups[group]}</h3>
            {members.map((person) => (
              <PersonCard key={person.id} person={person} />
            ))}
          </section>
        );
      })}
    </>
  );
}
