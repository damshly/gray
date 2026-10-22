import { statsData } from '@/config/why-us';
import { SectionHeader } from '@/components/ui';
import ReasonCard from './reason-card';
import StatsBanner from './stats-banner';
import { Award, Clock, Leaf, CircleDollarSign } from 'lucide-react';

export const reasonsData = [
  {
    id: 'qualitaet',
    tag: 'Präzision & Sorgfalt',
    title: 'Kompromisslose Qualität',
    description:
      'Wir setzen auf modernste Reinigungstechnologien und geschultes Fachpersonal. Jedes Objekt wird mit größter Sorgfalt und nach strengen Qualitätskriterien gereinigt.',
    icon: Award,
  },
  {
    id: 'zuverlaessigkeit',
    tag: 'Termintreue & Diskretion',
    title: '100% Zuverlässigkeit',
    description:
      'Feste Ansprechpartner, garantierte Pünktlichkeit und reibungslose Abläufe. Wir arbeiten diskret und passen uns flexibel Ihren Betriebs- oder Wunschzeiten an.',
    icon: Clock,
  },
  {
    id: 'umwelt',
    tag: 'Nachhaltig & Sicher',
    title: 'Ökologische Reinigungsmittel',
    description:
      'Für den Schutz Ihrer Gesundheit und unserer Umwelt nutzen wir biologisch abbaubare, materialschonende und hochwirksame Profi-Reinigungsprodukte.',
    icon: Leaf,
  },
  {
    id: 'fairness',
    tag: 'Fair & Transparent',
    title: 'Transparente Preisgestaltung',
    description:
      'Keine versteckten Nebenkosten. Wir erstellen Ihnen nach persönlicher Beratung ein faires, transparentes und genau auf Ihre Bedürfnisse zugeschnittenes Angebot.',
    icon: CircleDollarSign,
  },
];

export default function WhyUs() {
  return (
    <section
      id="ueber-mk"
      className="relative w-full overflow-hidden bg-porcelain pb-24 pt-24 text-ink sm:pb-32 lg:pb-36"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-12 lg:px-20">
        {/* Section Header */}
        <SectionHeader
          label="Warum MK Reinigung"
          title="Ihr verlässlicher Partner für glänzende Ergebnisse"
          description="Mit Leidenschaft, modernem Equipment und geschultem Blick für Details sorgen wir dafür, dass Ihre Räumlichkeiten stets einen perfekten und gepflegten Eindruck hinterlassen."
          className="mb-16 sm:mb-20"
        />

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-10 border-t border-rule pt-10 md:grid-cols-2">
          {reasonsData.map((reason) => (
            <ReasonCard key={reason.id} reason={reason} />
          ))}
        </div>

        {/* Highlight Stats Banner */}
        <StatsBanner stats={statsData} />
      </div>
    </section>
  );
}
