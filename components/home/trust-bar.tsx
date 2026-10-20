import {
  CalendarCheck,
  MapPin,
  MessageCircle,
  Users,
} from "lucide-react";

const trustItems = [
  { id: "abstimmung", label: "Persönliche Abstimmung", icon: MessageCircle },
  { id: "regelmaessig", label: "Regelmäßige & individuelle Reinigung", icon: CalendarCheck },
  { id: "gewerbe-privat", label: "Für Gewerbe & Privatkunden", icon: Users },
  { id: "region", label: "Rottweil & Umgebung", icon: MapPin },
];

/**
 * Trust bar directly below the hero (STARTSEITE section 3).
 * Four short points, no long copy.
 */
export default function TrustBar() {
  return (
    <section
      aria-label="Vertrauen"
      className="relative z-20 w-full border-y border-white/15 bg-brand-teal/70 text-white backdrop-blur-xl"
    >
      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-4 px-6 py-8 sm:grid-cols-2 sm:gap-6 sm:px-12 sm:py-10 lg:grid-cols-4 lg:px-20">
        {trustItems.map((item) => {
          const Icon = item.icon;

          return (
            <div key={item.id} className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-sm font-bold leading-snug text-white sm:text-base">
                {item.label}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
