import {
  Briefcase,
  Building2,
  CalendarClock,
  Check,
  Clock,
  Factory,
  Home,
  ListChecks,
  MapPin,
  MessagesSquare,
  SlidersHorizontal,
  Stethoscope,
  UserCheck,
} from "lucide-react";
import type {
  FaqItem,
  HomeServiceItem,
  IconContentItem,
  ProcessStep,
  TrustPoint,
} from "@/types";

/**
 * Homepage copy transcribed from the client sources STARTSEITE.docx and
 * الخدمات.docx. Keep the wording aligned with those documents.
 */

export const trustPoints: TrustPoint[] = [
  { label: "Persönliche Abstimmung", icon: Check },
  { label: "Regelmäßige & individuelle Reinigung", icon: CalendarClock },
  { label: "Für Gewerbe & Privatkunden", icon: Building2 },
  { label: "Rottweil & Umgebung", icon: MapPin },
];

export const homeServices: HomeServiceItem[] = [
  {
    id: "unterhalt",
    number: "01",
    title: "Unterhalts- & Gebäudereinigung",
    description:
      "Regelmäßige Sauberkeit für Arbeitsplätze, Immobilien und Gemeinschaftsbereiche. Wir stimmen Bereiche, Aufgaben und Reinigungsintervalle auf Ihr Objekt ab.",
    items: [
      "Büro- & Praxisreinigung",
      "Treppenhaus- & Gemeinschaftsreinigung",
      "Gewerbe- & Objektpflege",
    ],
    href: "/leistungen/unterhalts-gebaeudereinigung",
    linkLabel: "Unterhalts- & Gebäudereinigung entdecken",
    imageSrc: "/services/Unterhalts-Gebäudereinigung.jpeg",
    imageAlt: "Reinigung eines Büroarbeitsplatzes",
  },
  {
    id: "glas",
    number: "02",
    title: "Glas- & Fassadenreinigung",
    description:
      "Klare Sicht und ein gepflegtes Erscheinungsbild für Ihre Immobilie. Wir stimmen die Reinigung auf die vorhandenen Flächen, deren Zugänglichkeit und Ihren Bedarf ab.",
    items: [
      "Fenster- & Glasreinigung",
      "Schaufenster- & Glasfassadenreinigung",
      "Wintergarten- & Rahmenreinigung",
    ],
    href: "/leistungen/glas-fassadenreinigung",
    linkLabel: "Glas- & Fassadenreinigung entdecken",
    imageSrc: "/services/Glas-Fassadenreinigung.jpeg",
    imageAlt: "Fensterreinigung in einem modernen Bürogebäude",
  },
  {
    id: "grund",
    number: "03",
    title: "Grund- & Spezialreinigung",
    description:
      "Wenn eine normale Reinigung nicht mehr ausreicht: intensive Reinigung nach Bau- und Renovierungsarbeiten oder bei stark beanspruchten Flächen.",
    items: [
      "Bau- & Bauendreinigung",
      "Grund- & Bodenreinigung",
      "Sonder- & Intensivreinigung",
    ],
    href: "/leistungen/grund-spezialreinigung",
    linkLabel: "Grund- & Spezialreinigung entdecken",
    imageSrc: "/services/Grund-Spezialreinigung.jpeg",
    imageAlt: "Gründliche Reinigung eines Wohnraums",
  },
];

export const valuesData: IconContentItem[] = [
  {
    id: "objekt",
    title: "Reinigung mit Blick auf Ihr Objekt",
    description:
      "Wir schauen nicht nur auf die Fläche, sondern darauf, wie Ihre Räume genutzt werden. Daraus ergibt sich ein Reinigungsumfang, der zu Ihrem Objekt passt.",
    icon: Building2,
  },
  {
    id: "absprachen",
    title: "Klare Absprachen",
    description:
      "Was gereinigt wird, wann die Reinigung stattfindet und welche Bereiche besonders berücksichtigt werden sollen, wird vorab gemeinsam besprochen.",
    icon: MessagesSquare,
  },
  {
    id: "gruendlich",
    title: "Gründlich, ohne unnötigen Aufwand",
    description:
      "Eine gute Reinigung muss nicht kompliziert sein. Wir konzentrieren uns auf die Bereiche, die für Sauberkeit, Hygiene und den gepflegten Eindruck Ihrer Räume entscheidend sind.",
    icon: Check,
  },
  {
    id: "regional",
    title: "Regional für Sie da",
    description:
      "MK Reinigung ist in Rottweil und Umgebung tätig. Kurze Wege und eine direkte Abstimmung machen die Zusammenarbeit unkompliziert.",
    icon: MapPin,
  },
  {
    id: "ansprechpartner",
    title: "Persönlicher Ansprechpartner",
    description:
      "Sie sollen nicht jedes Mal erklären müssen, worum es geht. Wir legen Wert auf eine direkte und verlässliche Kommunikation.",
    icon: UserCheck,
  },
  {
    id: "individuell",
    title: "Individuelle Reinigung statt Standardpaket",
    description:
      "Nicht jedes Büro, jede Praxis und jedes Gewerbeobjekt braucht denselben Reinigungsplan. Deshalb stimmen wir unsere Leistungen individuell auf Ihren Bedarf ab.",
    icon: SlidersHorizontal,
  },
];

export const workPrinciples: IconContentItem[] = [
  {
    id: "ablaeufe",
    title: "Klare Abläufe",
    description:
      "Eine gute Unterhaltsreinigung sollte nicht jedes Mal neu organisiert werden müssen. Sie braucht klare Abläufe, nachvollziehbare Leistungen und einen Ansprechpartner, der weiß, worauf es in Ihrem Objekt ankommt.",
    icon: ListChecks,
  },
  {
    id: "rhythmus",
    title: "Passender Rhythmus",
    description:
      "Nicht jedes Objekt benötigt eine tägliche Reinigung. Je nach Nutzung können unterschiedliche Intervalle sinnvoll sein – täglich, mehrmals pro Woche, wöchentlich oder nach individuellem Reinigungsplan.",
    icon: CalendarClock,
  },
  {
    id: "zeiten",
    title: "Flexible Zeiten",
    description:
      "Die Reinigung soll Ihren Arbeitsablauf möglichst wenig stören. Deshalb können Reinigungszeiten – soweit organisatorisch möglich – an Ihre Betriebszeiten angepasst werden.",
    icon: Clock,
  },
];

export const audiencesData: IconContentItem[] = [
  {
    id: "bueros",
    title: "Büros & Arbeitsräume",
    description:
      "Für Unternehmen, die Wert auf gepflegte Arbeitsplätze und einen verlässlichen Reinigungsablauf legen.",
    icon: Briefcase,
  },
  {
    id: "praxen",
    title: "Praxen & Kanzleien",
    description:
      "Für Räume, in denen ein sauberer und gepflegter Eindruck besonders wichtig ist.",
    icon: Stethoscope,
  },
  {
    id: "gewerbe",
    title: "Gewerbe & Betriebe",
    description:
      "Für gewerblich genutzte Räume, Betriebsflächen und weitere Objekte mit individuellem Reinigungsbedarf.",
    icon: Factory,
  },
  {
    id: "privat",
    title: "Private Räume",
    description:
      "Auch private Kunden können unsere Reinigungsleistungen passend zu ihrem Bedarf anfragen.",
    icon: Home,
  },
];

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Anfrage",
    description:
      "Sie erzählen uns kurz, welches Objekt gereinigt werden soll und was Sie benötigen.",
  },
  {
    number: "02",
    title: "Abstimmung & Angebot",
    description:
      "Wir besprechen die Räumlichkeiten, den gewünschten Reinigungsumfang und den passenden Turnus. Auf Grundlage der besprochenen Anforderungen erhalten Sie ein auf Ihr Objekt abgestimmtes Angebot.",
  },
  {
    number: "03",
    title: "Reinigung",
    description:
      "Nach der Vereinbarung stimmen wir den Ablauf ab und beginnen zum vereinbarten Termin mit der Reinigung.",
  },
];

export const faqData: FaqItem[] = [
  {
    question: "Welche Reinigungsleistungen bietet MK Reinigung an?",
    answer:
      "MK Reinigung bietet unter anderem Unterhalts- und Gebäudereinigung, Glas- und Fassadenreinigung sowie Grund- und Spezialreinigung für Privat- und Gewerbekunden an.",
  },
  {
    question: "Für welche Objekte bietet MK Reinigung Reinigung an?",
    answer:
      "Wir reinigen unter anderem Büros, Praxen, Kanzleien, Gewerberäume und weitere private oder gewerblich genutzte Objekte.",
  },
  {
    question: "Bietet MK Reinigung regelmäßige Reinigungen an?",
    answer:
      "Ja. Je nach Objekt und Bedarf können regelmäßige Reinigungsintervalle individuell abgestimmt werden.",
  },
  {
    question: "Ist auch eine einmalige Grund- oder Sonderreinigung möglich?",
    answer:
      "Ja. Auch einzelne intensive Reinigungen können angefragt werden. Der genaue Umfang wird individuell besprochen.",
  },
  {
    question: "In welcher Region ist MK Reinigung tätig?",
    answer:
      "MK Reinigung ist in Rottweil und Umgebung tätig. Ob Ihr Standort zu unserem Einsatzgebiet gehört, können Sie gerne direkt bei uns anfragen.",
  },
  {
    question: "Wie kann ich ein Angebot erhalten?",
    answer:
      "Beschreiben Sie uns kurz Ihr Objekt, die gewünschte Reinigungsleistung und – wenn möglich – den gewünschten Reinigungsrhythmus. Anschließend können wir den weiteren Ablauf mit Ihnen besprechen.",
  },
];
