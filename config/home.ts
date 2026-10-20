import {
  Building2,
  CalendarCheck,
  ClipboardList,
  Factory,
  House,
  MapPin,
  MessageCircle,
  ScanEye,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Stethoscope,
  UserRound,
} from "lucide-react";
import type {
  AudienceItem,
  FaqItem,
  ProcessStep,
  ValueItem,
  WorkPrinciple,
} from "@/types";

/**
 * Copy for the start page, taken from the STARTSEITE document in the
 * "MK reinigung" Drive folder (mk/docs/04-startseite.md).
 * Order and wording follow the document; only connective words were added.
 */

export const servicePreviewCopy: Record<
  string,
  { description: string; linkLabel: string }
> = {
  unterhaltsreinigung: {
    description:
      "Regelmäßige Reinigung für Büros, Praxen, Kanzleien und Gewerberäume – abgestimmt auf die Nutzung Ihres Objekts und Ihren Reinigungsrhythmus.",
    linkLabel: "Unterhaltsreinigung",
  },
  glasreinigung: {
    description:
      "Saubere Fenster und Glasflächen sorgen für mehr Licht und einen gepflegten Gesamteindruck – je nach Objekt auch Rahmen, Falze und größere Glasflächen.",
    linkLabel: "Glas- & Fensterreinigung",
  },
  grundreinigung: {
    description:
      "Wenn die normale Reinigung nicht mehr ausreicht: intensive Reinigung nach Bau- und Renovierungsarbeiten oder bei besonders beanspruchten Räumen und Oberflächen.",
    linkLabel: "Grund- & Baureinigung",
  },
};

export const valuesData: ValueItem[] = [
  {
    id: "objekt",
    title: "Reinigung mit Blick auf Ihr Objekt",
    description:
      "Wir schauen nicht nur auf die Fläche, sondern darauf, wie Ihre Räume genutzt werden. Daraus ergibt sich ein Reinigungsumfang, der zu Ihrem Objekt passt.",
    icon: ScanEye,
  },
  {
    id: "absprachen",
    title: "Klare Absprachen",
    description:
      "Was gereinigt wird, wann die Reinigung stattfindet und welche Bereiche besonders berücksichtigt werden sollen, wird vorab gemeinsam besprochen.",
    icon: ClipboardList,
  },
  {
    id: "gruendlich",
    title: "Gründlich, ohne unnötigen Aufwand",
    description:
      "Eine gute Reinigung muss nicht kompliziert sein. Wir konzentrieren uns auf die Bereiche, die für Sauberkeit, Hygiene und den gepflegten Eindruck Ihrer Räume entscheidend sind.",
    icon: Sparkles,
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
    icon: UserRound,
  },
  {
    id: "individuell",
    title: "Individuelle Reinigung statt Standardpaket",
    description:
      "Nicht jedes Büro, jede Praxis und jedes Gewerbeobjekt braucht denselben Reinigungsplan. Deshalb stimmen wir unsere Leistungen individuell auf Ihren Bedarf ab.",
    icon: SlidersHorizontal,
  },
];

export const workPrinciplesData: WorkPrinciple[] = [
  {
    id: "zuhoeren",
    title: "Erst zuhören, dann planen",
    description:
      "Wir besprechen die Räumlichkeiten, den gewünschten Reinigungsumfang und den passenden Turnus.",
    icon: MessageCircle,
  },
  {
    id: "plan",
    title: "Ein Plan, der zu Ihrem Objekt passt",
    description:
      "Was gereinigt wird, wann die Reinigung stattfindet und welche Bereiche besonders berücksichtigt werden sollen, wird vorab gemeinsam besprochen.",
    icon: CalendarCheck,
  },
  {
    id: "kommunikation",
    title: "Ein Ansprechpartner, kurze Wege",
    description:
      "Sie sollen nicht jedes Mal erklären müssen, worum es geht. Wir legen Wert auf eine direkte und verlässliche Kommunikation.",
    icon: ShieldCheck,
  },
];

export const audienceData: AudienceItem[] = [
  {
    id: "bueros",
    title: "Büros & Arbeitsräume",
    description:
      "Für Unternehmen, die Wert auf gepflegte Arbeitsplätze und einen verlässlichen Reinigungsablauf legen.",
    icon: Building2,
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
    icon: House,
  },
];

export const processStepsData: ProcessStep[] = [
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
      "Wir besprechen die Räumlichkeiten, den gewünschten Reinigungsumfang und den passenden Turnus. Auf dieser Grundlage erhalten Sie ein auf Ihr Objekt abgestimmtes Angebot.",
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
      "MK Reinigung bietet unter anderem Unterhalts- und Büroreinigung, Glas- und Fensterreinigung sowie Grund-, Bau- und Sonderreinigung für Privat- und Gewerbekunden an.",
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

