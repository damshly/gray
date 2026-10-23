import { ServiceItem } from "@/types";

/**
 * Service content transcribed from the client documents
 * public/trello/New Service_1.docx, New Service-2.docx and New Service-3.docx.
 *
 * The client recommends root-level URLs for these pages. This project keeps
 * them below /leistungen so the existing page hierarchy stays intact.
 */
export const servicesData: ServiceItem[] = [
  {
    id: "unterhalt",
    slug: "unterhalts-gebaeudereinigung",
    number: "01",
    category: "Unterhalt & Gebäude",
    title: "Unterhalts- & Gebäudereinigung",
    subtitle:
      "Regelmäßige Sauberkeit für Arbeitsplätze, Immobilien und Gemeinschaftsbereiche.",
    heroTitle: "Unterhalts- & Gebäudereinigung in Rottweil",
    intro: [
      "Saubere Räume schaffen eine angenehme Umgebung und tragen zu einem gepflegten Erscheinungsbild Ihrer Immobilie bei. Mit der Unterhalts- und Gebäudereinigung von MK Reinigung erhalten Sie eine auf Ihre Räumlichkeiten abgestimmte Reinigungslösung in Rottweil und Umgebung.",
      "Ob Büro, Gewerbefläche oder gemeinschaftlich genutztes Gebäude: Wir besprechen mit Ihnen, welche Bereiche gereinigt werden sollen, welche Aufgaben wichtig sind und in welchen Abständen die Reinigung erfolgen soll.",
    ],
    sections: [
      {
        id: "bedeutung",
        title: "Was bedeutet Unterhalts- und Gebäudereinigung?",
        paragraphs: [
          "Die Unterhaltsreinigung umfasst wiederkehrende Reinigungsarbeiten, mit denen der bestehende Sauberkeitszustand erhalten wird. Die Gebäudereinigung ist der übergeordnete Begriff für die Pflege unterschiedlicher Innenbereiche und Oberflächen eines Objekts.",
          "Je nach Vereinbarung können dazu die Bodenpflege, das Abwischen geeigneter Oberflächen, die Reinigung von Sanitärbereichen und die Pflege gemeinschaftlich genutzter Flächen gehören.",
          "Welche Arbeiten tatsächlich durchgeführt werden, legen wir gemeinsam mit Ihnen fest.",
        ],
      },
      {
        id: "leistungsumfang",
        title: "Was kann die regelmäßige Reinigung umfassen?",
        paragraphs: [
          "Der konkrete Leistungsumfang hängt von Ihrem Objekt ab. Je nach Auftrag können folgende Arbeiten vereinbart werden:",
        ],
        items: [
          "Böden saugen, kehren und wischen, entsprechend dem Bodenbelag",
          "Zugängliche Oberflächen und Ablageflächen reinigen",
          "Abfallbehälter leeren, sofern vereinbart",
          "Sanitärbereiche und geeignete Kontaktflächen reinigen",
          "Eingangs- und Gemeinschaftsbereiche pflegen",
          "Vereinbarte Innenbereiche regelmäßig kontrollieren und reinigen",
        ],
        note: "Spezielle Desinfektionsmaßnahmen, die Reinigung empfindlicher Oberflächen oder zusätzliche Sonderarbeiten werden bei Bedarf gesondert abgestimmt.",
      },
      {
        id: "zielgruppe",
        title: "Für wen eignet sich die Unterhaltsreinigung?",
        paragraphs: [
          "Unsere Leistungen richten sich an Unternehmen, Bürobetreiber, Eigentümer, Vermieter und Privatkunden mit entsprechendem Reinigungsbedarf.",
          "Gerade bei regelmäßig genutzten Räumen ist eine klare Planung sinnvoll. Sie erleichtert die Abstimmung der Aufgaben und sorgt dafür, dass die Reinigung zum tatsächlichen Bedarf passt.",
        ],
      },
      {
        id: "vorteile",
        title: "Ihre Vorteile mit MK Reinigung",
        benefits: [
          {
            title: "Individuelle Reinigungsintervalle",
            description:
              "Ob regelmäßig mehrmals pro Woche oder in größeren Abständen: Wir besprechen, welcher Rhythmus für Ihr Objekt geeignet ist.",
          },
          {
            title: "Klare Leistungsvereinbarung",
            description:
              "Sie wissen, welche Bereiche und Aufgaben Bestandteil des vereinbarten Auftrags sind.",
          },
          {
            title: "Sorgfältige Ausführung",
            description:
              "Wir legen Wert auf eine gründliche Reinigung und einen pfleglichen Umgang mit den vorhandenen Materialien.",
          },
          {
            title: "Flexible Abstimmung",
            description:
              "Reinigungstermine und Abläufe werden im Rahmen der vereinbarten Möglichkeiten auf Ihre Anforderungen abgestimmt.",
          },
        ],
      },
      {
        id: "ablauf",
        title: "So läuft die Zusammenarbeit ab",
        paragraphs: [
          "Zunächst besprechen wir die Größe und Nutzung des Objekts sowie die gewünschten Leistungen. Anschließend legen wir den Umfang und die Intervalle fest. Auf dieser Grundlage erstellen wir Ihr individuelles Angebot.",
          "Nach der Beauftragung stimmen wir die Durchführung und die Termine mit Ihnen ab.",
        ],
      },
    ],
    faqs: [
      {
        question: "Wie häufig sollte eine Unterhaltsreinigung erfolgen?",
        answer:
          "Das hängt von der Nutzung, der Anzahl der Personen und den Anforderungen an die Räume ab. Gemeinsam legen wir einen passenden Turnus fest.",
      },
      {
        question: "Kann ich nur bestimmte Bereiche reinigen lassen?",
        answer:
          "Ja. Der Leistungsumfang kann auf vereinbarte Bereiche begrenzt werden, beispielsweise auf Büros, Sanitäranlagen oder Gemeinschaftsflächen.",
      },
      {
        question: "Ist die Reinigung auch außerhalb der Geschäftszeiten möglich?",
        answer:
          "Die gewünschten Zeitfenster können bei der Anfrage besprochen werden. Die Umsetzung hängt von der individuellen Terminvereinbarung ab.",
      },
      {
        question: "Was kostet eine Unterhaltsreinigung?",
        answer:
          "Der Preis richtet sich unter anderem nach Fläche, Reinigungsumfang, Häufigkeit und Zugänglichkeit. Nach Klärung dieser Punkte erhalten Sie ein individuelles Angebot.",
      },
    ],
    cta: {
      title: "Jetzt Unterhaltsreinigung in Rottweil anfragen",
      paragraphs: [
        "Sie möchten Ihre Räumlichkeiten regelmäßig professionell reinigen lassen?",
        "Kontaktieren Sie MK Reinigung. Gemeinsam finden wir heraus, welcher Leistungsumfang zu Ihrem Objekt passt.",
      ],
      note: "MK Reinigung – Ihre Reinigungslösung für Rottweil und Umgebung.",
    },
    imageSrc: "/services/Unterhalts-Gebäudereinigung.jpeg",
    imageAlt: "Unterhaltsreinigung eines Büroarbeitsplatzes",
    imagePosition: "right",
    metaTitle: "Unterhaltsreinigung Rottweil | MK Reinigung",
    metaDescription:
      "Professionelle Unterhalts- und Gebäudereinigung in Rottweil und Umgebung. Individuelle Reinigungslösungen für Büros, Treppenhäuser und Gewerbeobjekte.",
    subServices: [
      {
        id: "buero-praxis",
        slug: "buero-praxisreinigung",
        title: "Büro- & Praxisreinigung",
        shortDesc:
          "Saubere Arbeitsbereiche, Besprechungsräume und vereinbarte Sanitärbereiche sorgen für einen gepflegten Eindruck. Wir stimmen die Reinigungsarbeiten auf die Nutzung Ihrer Räumlichkeiten ab.",
          imageSrc: "/services/Büro-Praxisreinigung.jpeg",
          imageAlt: "Büro- und Praxisreinigung",
        heroTitle: "Büro- & Praxisreinigung in Rottweil",
        subtitle: "Saubere Arbeitsräume für einen professionellen Eindruck",
        intro: [
          "Gepflegte Arbeitsplätze schaffen eine angenehme Umgebung für Mitarbeitende, Kunden und Besucher. MK Reinigung unterstützt Unternehmen in Rottweil und Umgebung mit individuell abgestimmten Reinigungsleistungen für Büros und geeignete Praxisräume.",
        ],
        sections: [
          {
            id: "leistungen",
            title: "Unsere Reinigungsleistungen",
            paragraphs: [
              "Je nach vereinbartem Umfang reinigen wir Arbeitsbereiche, Besprechungsräume, Böden, zugängliche Oberflächen und Sanitärbereiche. Auch Küchen- und Aufenthaltsräume können berücksichtigt werden.",
              "Welche Aufgaben regelmäßig ausgeführt werden, halten wir gemeinsam mit Ihnen fest.",
            ],
          },
          {
            id: "arbeitsalltag",
            title: "Reinigung passend zu Ihrem Arbeitsalltag",
            paragraphs: [
              "Jedes Unternehmen hat eigene Abläufe. Deshalb besprechen wir, wann die Reinigung stattfinden soll und welche Bereiche besondere Aufmerksamkeit benötigen. Termine außerhalb der regulären Arbeitszeit können auf Anfrage abgestimmt werden.",
            ],
          },
          {
            id: "oberflaechen",
            title: "Sorgfalt bei unterschiedlichen Oberflächen",
            paragraphs: [
              "Schreibtische, Böden, Glasflächen und weitere Materialien benötigen eine geeignete Reinigung. Wir berücksichtigen die jeweiligen Oberflächeneigenschaften und stimmen erforderliche Besonderheiten vorab ab.",
            ],
          },
          {
            id: "zielgruppe",
            title: "Für wen ist die Leistung geeignet?",
            paragraphs: [
              "Unser Angebot richtet sich an kleinere und größere Büros, Dienstleistungsunternehmen und geeignete Praxisräume. Besondere Hygienevorgaben und spezielle Anforderungen müssen vorab besprochen werden.",
            ],
          },
          {
            id: "angebot",
            title: "So erhalten Sie Ihr Angebot",
            paragraphs: [
              "Nennen Sie uns den Standort, die ungefähre Fläche und die gewünschten Reinigungsintervalle. Wir klären mit Ihnen den Umfang und erstellen ein individuelles Angebot.",
            ],
          },
        ],
        faqs: [
          {
            question: "Kann die Reinigung regelmäßig stattfinden?",
            answer:
              "Ja, ein wiederkehrender Rhythmus kann individuell vereinbart werden.",
          },
          {
            question: "Werden Sanitärbereiche mitgereinigt?",
            answer:
              "Ja, sofern diese Bestandteil des vereinbarten Leistungsumfangs sind.",
          },
          {
            question: "Ist eine Reinigung kleiner Büros möglich?",
            answer:
              "Fragen Sie uns gerne nach einer passenden Lösung für Ihr Objekt.",
          },
        ],
        cta: {
          title: "Jetzt Büroreinigung anfragen",
          paragraphs: [
            "MK Reinigung ist Ihr Ansprechpartner für vereinbarte Büro- und geeignete Praxisreinigungen in Rottweil und Umgebung. Nehmen Sie Kontakt auf und besprechen Sie Ihren Bedarf mit uns.",
          ],
        },
        metaTitle: "Büro- & Praxisreinigung Rottweil | MK Reinigung",
        metaDescription:
          "Reinigung für Büros und geeignete Praxisräume in Rottweil und Umgebung. Individuell abgestimmte Leistungen für Arbeitsbereiche, Böden und Sanitärbereiche.",
      },
      {
        id: "treppenhaus",
        slug: "treppenhausreinigung",
        title: "Treppenhaus- & Gemeinschaftsreinigung",
        shortDesc:
          "Treppen, Eingangsbereiche und gemeinschaftlich genutzte Flächen werden täglich von unterschiedlichen Menschen genutzt. Eine regelmäßige Reinigung hilft dabei, diese Bereiche gepflegt zu halten.",
          imageSrc: "/services/Treppenhaus-Gemeinschaftsreinigung.jpeg",
          imageAlt: "Treppenhaus- und Gemeinschaftsreinigung",
        heroTitle: "Treppenhaus- & Gemeinschaftsreinigung in Rottweil",
        subtitle: "Gepflegte Eingänge und saubere Gemeinschaftsflächen",
        intro: [
          "Treppenhäuser und Eingangsbereiche prägen den ersten Eindruck eines Gebäudes. Durch die regelmäßige Nutzung sammeln sich Staub, Straßenschmutz und andere Verunreinigungen an.",
          "MK Reinigung bietet individuell abgestimmte Reinigungsleistungen für geeignete Treppenhäuser und Gemeinschaftsbereiche in Rottweil und Umgebung.",
        ],
        sections: [
          {
            id: "bereiche",
            title: "Welche Bereiche können gereinigt werden?",
            paragraphs: [
              "Je nach Auftrag umfasst die Reinigung beispielsweise Treppenstufen, Podeste, zugängliche Bodenflächen, Eingangsbereiche und Handläufe. Auch weitere vereinbarte Gemeinschaftsflächen können berücksichtigt werden.",
              "Briefkästen, Aufzugbereiche, Türen und Glasflächen werden nach Absprache in den Leistungsumfang aufgenommen.",
            ],
          },
          {
            id: "rhythmus",
            title: "Regelmäßigkeit nach Bedarf",
            paragraphs: [
              "Ein stark frequentiertes Mehrfamilienhaus benötigt möglicherweise häufigere Reinigung als ein Gebäude mit wenigen Nutzern. Wir besprechen die Nutzung und stimmen einen geeigneten Reinigungsrhythmus mit Ihnen ab.",
            ],
          },
          {
            id: "eigentuemer",
            title: "Für Eigentümer und Hausverwaltungen",
            paragraphs: [
              "Unsere Leistung eignet sich für Eigentümer, Vermieter, Hausverwaltungen und Verantwortliche für gemeinschaftlich genutzte Immobilien. Ein klar definierter Umfang schafft Transparenz und erleichtert die laufende Organisation.",
            ],
          },
          {
            id: "materialien",
            title: "Sorgfalt für Böden und Materialien",
            paragraphs: [
              "Nicht jeder Bodenbelag darf auf dieselbe Weise behandelt werden. Deshalb berücksichtigen wir die vorhandenen Materialien und stimmen geeignete Reinigungsverfahren ab.",
            ],
          },
          {
            id: "beauftragung",
            title: "So funktioniert die Beauftragung",
            paragraphs: [
              "Sie teilen uns mit, um welche Immobilie es sich handelt und welche Bereiche gereinigt werden sollen. Auf dieser Grundlage besprechen wir Häufigkeit, Umfang und Terminplanung.",
            ],
          },
        ],
        faqs: [
          {
            question: "Wie oft sollte ein Treppenhaus gereinigt werden?",
            answer:
              "Das richtet sich nach der Anzahl der Nutzer, der Verschmutzung und den Anforderungen des Gebäudes.",
          },
          {
            question: "Können mehrere Objekte betreut werden?",
            answer:
              "Fragen Sie uns nach den Möglichkeiten für Ihre Immobilien.",
          },
          {
            question: "Sind Eingangsbereiche eingeschlossen?",
            answer:
              "Diese können nach Absprache Teil des Auftrags sein.",
          },
        ],
        cta: {
          title: "Treppenhausreinigung in Rottweil anfragen",
          paragraphs: [
            "Sie möchten Ihre Gemeinschaftsflächen regelmäßig pflegen lassen? Kontaktieren Sie MK Reinigung für eine individuelle Abstimmung und ein unverbindliches Angebot.",
          ],
        },
        metaTitle: "Treppenhausreinigung Rottweil | MK Reinigung",
        metaDescription:
          "Reinigung für Treppenhäuser, Eingangsbereiche und gemeinschaftlich genutzte Flächen in Rottweil und Umgebung. Individuell abgestimmter Rhythmus und Umfang.",
      },
      {
        id: "gewerbe-objekt",
        slug: "gewerbe-objektreinigung",
        title: "Gewerbe- & Objektpflege",
        shortDesc:
          "Für Geschäftsflächen und weitere geeignete Gewerbeobjekte entwickeln wir eine bedarfsgerechte Reinigungslösung. Umfang und Intervalle richten sich nach der Nutzung und den vereinbarten Anforderungen.",
          imageSrc: "/services/Gewerbe-Objektpflege.jpeg",
          imageAlt: "Gewerbe- und Objektpflege",
        heroTitle: "Gewerbe- & Objektpflege in Rottweil",
        subtitle:
          "Professionelle Reinigung für gewerblich genutzte Flächen",
        intro: [
          "Gepflegte Räumlichkeiten unterstützen einen professionellen Unternehmensauftritt und sorgen für ein angenehmes Arbeitsumfeld. MK Reinigung entwickelt bedarfsgerechte Reinigungslösungen für geeignete Gewerbeobjekte in Rottweil und Umgebung.",
        ],
        sections: [
          {
            id: "nutzung",
            title: "Reinigung nach Nutzung und Objektart",
            paragraphs: [
              "Geschäftsräume, Büros, Aufenthaltsbereiche und weitere gewerblich genutzte Innenflächen stellen unterschiedliche Anforderungen. Gemeinsam legen wir fest, welche Bereiche gereinigt werden sollen und welche Aufgaben regelmäßig anfallen.",
            ],
          },
          {
            id: "leistungsumfang",
            title: "Unser möglicher Leistungsumfang",
            paragraphs: [
              "Je nach Objekt und Vereinbarung können Bodenpflege, die Reinigung zugänglicher Oberflächen, Eingangsbereiche, Sanitäranlagen und Gemeinschaftsflächen Bestandteil der Leistung sein.",
              "Spezielle Produktionsbereiche oder Bereiche mit besonderen Sicherheits- und Hygieneanforderungen müssen vorab geprüft werden.",
            ],
          },
          {
            id: "reinigungsplan",
            title: "Ein abgestimmter Reinigungsplan",
            paragraphs: [
              "Ein klarer Plan legt fest, welche Aufgaben in welchen Bereichen und in welchem Turnus ausgeführt werden. Dadurch können die Leistungen an den tatsächlichen Bedarf angepasst werden.",
            ],
          },
          {
            id: "ablaeufe",
            title: "Reinigung, die sich in Abläufe einfügt",
            paragraphs: [
              "Wir besprechen gewünschte Termine und berücksichtigen Ihre betrieblichen Abläufe bei der Planung, soweit es die Vereinbarung ermöglicht.",
            ],
          },
          {
            id: "zielgruppe",
            title: "Für wen eignet sich die Objektpflege?",
            paragraphs: [
              "Das Angebot richtet sich an Unternehmen, Eigentümer gewerblicher Immobilien und Verantwortliche für geeignete Büro- und Geschäftsflächen.",
            ],
          },
        ],
        faqs: [
          {
            question: "Kann der Reinigungsumfang individuell festgelegt werden?",
            answer:
              "Ja. Die vereinbarten Aufgaben richten sich nach Ihrem Bedarf und dem Zustand des Objekts.",
          },
          {
            question: "Ist eine regelmäßige Betreuung möglich?",
            answer:
              "Ein regelmäßiger Turnus kann nach Absprache vereinbart werden.",
          },
          {
            question: "Wie wird der Preis berechnet?",
            answer:
              "Maßgeblich sind unter anderem Fläche, Nutzungsart, Reinigungsumfang und Häufigkeit.",
          },
        ],
        cta: {
          title: "Jetzt Objektpflege anfragen",
          paragraphs: [
            "Sie benötigen eine Reinigungslösung für Ihre Gewerbefläche? Sprechen Sie mit MK Reinigung über Ihr Objekt und erhalten Sie ein individuell abgestimmtes Angebot.",
          ],
        },
        metaTitle: "Gewerbe- & Objektpflege Rottweil | MK Reinigung",
        metaDescription:
          "Bedarfsgerechte Reinigung für Gewerbeflächen und geeignete Gewerbeobjekte in Rottweil und Umgebung. Umfang und Intervalle nach Nutzung und Anforderung.",
      },
    ],
  },
  {
    id: "glas",
    slug: "glas-fassadenreinigung",
    number: "02",
    category: "Glas & Fassade",
    title: "Glas- & Fassadenreinigung",
    subtitle:
      "Klare Sicht und ein gepflegtes Erscheinungsbild für Ihre Immobilie.",
    heroTitle: "Glas- & Fassadenreinigung in Rottweil",
    intro: [
      "Saubere Fenster und gepflegte Glasflächen lassen Räume heller wirken und tragen zu einem positiven Gesamteindruck bei. MK Reinigung bietet Glas- und Fensterreinigung für geeignete Objekte in Rottweil und Umgebung.",
      "Ob Fenster im Wohngebäude, Glasflächen im Büro oder Schaufenster im Geschäftsbereich: Wir stimmen die Reinigung auf die vorhandenen Flächen, deren Zugänglichkeit und Ihren Bedarf ab.",
    ],
    sections: [
      {
        id: "glasflaechen",
        title: "Professionelle Reinigung für Glasflächen",
        paragraphs: [
          "Glasflächen sind täglich Witterung, Staub, Fingerabdrücken und weiteren Ablagerungen ausgesetzt. Eine geeignete Reinigung entfernt diese Verschmutzungen und sorgt für ein gepflegtes Erscheinungsbild.",
          "Je nach Auftrag berücksichtigen wir Fensterflächen, Rahmen, Fensterbänke und weitere zugängliche Glasbereiche.",
        ],
      },
      {
        id: "leistungsumfang",
        title: "Was gehört zur Glasreinigung?",
        paragraphs: ["Der Umfang wird individuell vereinbart. Dazu können gehören:"],
        items: [
          "Reinigung der zugänglichen Glasflächen",
          "Reinigung vereinbarter Fensterrahmen und Fensterbänke",
          "Pflege geeigneter Glastüren und Innenverglasungen",
          "Reinigung von Schaufenstern",
          "Behandlung geeigneter Glasflächen in Wintergärten",
        ],
        note: "Die Reinigung von hoch gelegenen oder schwer zugänglichen Flächen setzt geeignete Arbeitsmittel und sichere Arbeitsbedingungen voraus. Solche Arbeiten werden vor einer Zusage geprüft.",
      },
      {
        id: "zielgruppe",
        title: "Für Gewerbe und Privathaushalte",
        paragraphs: [
          "Unsere Glasreinigung eignet sich für geeignete Wohngebäude, Büros, Geschäftsflächen und weitere Immobilien. Bei regelmäßiger Nutzung oder hoher Außenbelastung kann eine wiederkehrende Reinigung sinnvoll sein.",
        ],
      },
      {
        id: "materialien",
        title: "Sorgfältiger Umgang mit Glas und Rahmen",
        paragraphs: [
          "Glas, Dichtungen und Rahmenmaterialien reagieren unterschiedlich auf Reinigungsmittel und mechanische Beanspruchung. Deshalb berücksichtigen wir die jeweiligen Eigenschaften und stimmen besondere Anforderungen vorab ab.",
        ],
      },
      {
        id: "angebot",
        title: "So erhalten Sie ein Angebot",
        paragraphs: [
          "Für eine Einschätzung benötigen wir Angaben zum Objekt, zur Anzahl beziehungsweise Größe der Glasflächen und zu deren Zugänglichkeit. Auf dieser Grundlage besprechen wir den Umfang und erstellen ein individuelles Angebot.",
        ],
      },
    ],
    faqs: [
      {
        question: "Wie häufig sollten Fenster gereinigt werden?",
        answer:
          "Das hängt von der Lage, Witterung, Nutzung und den persönlichen Anforderungen ab. Wir stimmen einen passenden Rhythmus mit Ihnen ab.",
      },
      {
        question: "Können Rahmen mitgereinigt werden?",
        answer:
          "Ja, wenn dies vereinbart ist und Material sowie Zustand die entsprechende Reinigung zulassen.",
      },
      {
        question: "Reinigen Sie auch hohe Glasflächen?",
        answer:
          "Bitte sprechen Sie uns darauf an. Die Machbarkeit hängt von Höhe, Zugänglichkeit, Ausstattung und sicheren Arbeitsbedingungen ab.",
      },
      {
        question: "Was kostet eine Glasreinigung?",
        answer:
          "Die Kosten richten sich unter anderem nach Glasfläche, Verschmutzung, Zugänglichkeit und Leistungsumfang.",
      },
    ],
    cta: {
      title: "Jetzt Glasreinigung in Rottweil anfragen",
      paragraphs: [
        "Sie wünschen saubere Fenster, gepflegte Glasflächen oder eine passende Lösung für Ihre Immobilie?",
        "Kontaktieren Sie MK Reinigung für ein unverbindliches Angebot in Rottweil und Umgebung.",
      ],
    },
    imageSrc: "/services/Glas-Fassadenreinigung.jpeg",
    imageAlt: "Glas- und Fensterreinigung an einem modernen Gebäude",
    imagePosition: "left",
    metaTitle: "Glas- & Fensterreinigung Rottweil | MK Reinigung",
    metaDescription:
      "Glas-, Fenster- und vereinbarte Fassadenreinigung in Rottweil und Umgebung. Individuelle Lösungen für Gewerbe, Immobilien und Privathaushalte.",
    subServices: [
      // The source document repeats the Schaufenster page as the body for 2.1.
      // This page therefore uses the window/glass copy from the parent page,
      // without adding any claims that are not present in the source.
      {
        id: "fenster-glas",
        slug: "fenster-glasreinigung",
        title: "Fenster- & Glasreinigung",
        shortDesc:
          "Wir reinigen vereinbarte Glasflächen an Fenstern und Glastüren. Ziel ist ein sauberes Ergebnis ohne vermeidbare Schlieren oder Rückstände.",
          imageSrc: "/services/Fenster-Glasreinigung.jpeg",
          imageAlt: "Fenster- und Glasreinigung",
        heroTitle: "Fenster- & Glasreinigung in Rottweil",
        subtitle:
          "Vereinbarte Glasflächen an Fenstern und Glastüren reinigen",
        intro: [
          "Wir reinigen vereinbarte Glasflächen an Fenstern und Glastüren. Ziel ist ein sauberes Ergebnis ohne vermeidbare Schlieren oder Rückstände.",
          "MK Reinigung bietet Glas- und Fensterreinigung für geeignete Objekte in Rottweil und Umgebung.",
        ],
        sections: [
          {
            id: "leistungsumfang",
            title: "Was gehört zur Glasreinigung?",
            paragraphs: ["Der Umfang wird individuell vereinbart. Dazu können gehören:"],
            items: [
              "Reinigung der zugänglichen Glasflächen",
              "Reinigung vereinbarter Fensterrahmen und Fensterbänke",
              "Pflege geeigneter Glastüren und Innenverglasungen",
              "Reinigung von Schaufenstern",
              "Behandlung geeigneter Glasflächen in Wintergärten",
            ],
            note: "Die Reinigung von hoch gelegenen oder schwer zugänglichen Flächen setzt geeignete Arbeitsmittel und sichere Arbeitsbedingungen voraus. Solche Arbeiten werden vor einer Zusage geprüft.",
          },
          {
            id: "zielgruppe",
            title: "Für Gewerbe und Privathaushalte",
            paragraphs: [
              "Unsere Glasreinigung eignet sich für geeignete Wohngebäude, Büros, Geschäftsflächen und weitere Immobilien. Bei regelmäßiger Nutzung oder hoher Außenbelastung kann eine wiederkehrende Reinigung sinnvoll sein.",
            ],
          },
          {
            id: "materialien",
            title: "Sorgfältiger Umgang mit Glas und Rahmen",
            paragraphs: [
              "Glas, Dichtungen und Rahmenmaterialien reagieren unterschiedlich auf Reinigungsmittel und mechanische Beanspruchung. Deshalb berücksichtigen wir die jeweiligen Eigenschaften und stimmen besondere Anforderungen vorab ab.",
            ],
          },
          {
            id: "angebot",
            title: "So erhalten Sie ein Angebot",
            paragraphs: [
              "Für eine Einschätzung benötigen wir Angaben zum Objekt, zur Anzahl beziehungsweise Größe der Glasflächen und zu deren Zugänglichkeit. Auf dieser Grundlage besprechen wir den Umfang und erstellen ein individuelles Angebot.",
            ],
          },
        ],
        faqs: [
          {
            question: "Wie häufig sollten Fenster gereinigt werden?",
            answer:
              "Das hängt von der Lage, Witterung, Nutzung und den persönlichen Anforderungen ab. Wir stimmen einen passenden Rhythmus mit Ihnen ab.",
          },
          {
            question: "Können Rahmen mitgereinigt werden?",
            answer:
              "Ja, wenn dies vereinbart ist und Material sowie Zustand die entsprechende Reinigung zulassen.",
          },
          {
            question: "Reinigen Sie auch hohe Glasflächen?",
            answer:
              "Bitte sprechen Sie uns darauf an. Die Machbarkeit hängt von Höhe, Zugänglichkeit, Ausstattung und sicheren Arbeitsbedingungen ab.",
          },
          {
            question: "Was kostet eine Glasreinigung?",
            answer:
              "Die Kosten richten sich unter anderem nach Glasfläche, Verschmutzung, Zugänglichkeit und Leistungsumfang.",
          },
        ],
        cta: {
          title: "Jetzt Fensterreinigung anfragen",
          paragraphs: [
            "Sie wünschen saubere Fenster oder gepflegte Glasflächen? Kontaktieren Sie MK Reinigung für ein unverbindliches Angebot in Rottweil und Umgebung.",
          ],
        },
        metaTitle: "Fenster- & Glasreinigung Rottweil | MK Reinigung",
        metaDescription:
          "Fenster- und Glasreinigung für geeignete Objekte in Rottweil und Umgebung. Vereinbarte Glasflächen, Rahmen und Fensterbänke nach individueller Abstimmung.",
      },
      {
        id: "schaufenster-glasfassade",
        slug: "schaufenster-glasfassadenreinigung",
        title: "Schaufenster- & Glasfassadenreinigung",
        shortDesc:
          "Gepflegte Schaufenster unterstützen den professionellen Auftritt von Geschäften und Unternehmen. Glasfassaden können nach vorheriger Prüfung der Zugänglichkeit und technischen Anforderungen ebenfalls angefragt werden.",
          imageSrc: "/services/Schaufenster-Glasfassadenreinigung.jpeg",
          imageAlt: "Schaufenster- und Glasfassadenreinigung",
        heroTitle: "Schaufenster- & Glasfassadenreinigung in Rottweil",
        subtitle: "Ein gepflegter erster Eindruck beginnt mit sauberem Glas",
        intro: [
          "Schaufenster und verglaste Außenbereiche sind für Kunden, Besucher und Passanten unmittelbar sichtbar. Staub, Witterung und alltägliche Berührungen hinterlassen Spuren, die das Erscheinungsbild beeinträchtigen können.",
          "MK Reinigung bietet individuelle Lösungen für geeignete Schaufenster und Glasflächen in Rottweil und Umgebung.",
        ],
        sections: [
          {
            id: "schaufenster",
            title: "Schaufensterreinigung für Unternehmen",
            paragraphs: [
              "Saubere Schaufenster unterstützen eine gepflegte Präsentation von Waren, Dienstleistungen und Geschäftsräumen. Wir reinigen vereinbarte Glasflächen und stimmen den Umfang auf die örtlichen Gegebenheiten ab.",
            ],
          },
          {
            id: "glasfassaden",
            title: "Glasfassaden nach vorheriger Prüfung",
            paragraphs: [
              "Bei größeren Glasflächen spielen Höhe, Zugänglichkeit und die geeignete Arbeitsausrüstung eine entscheidende Rolle. Ob eine Fassadenreinigung durchgeführt werden kann, klären wir anhand der konkreten Anforderungen.",
            ],
          },
          {
            id: "bereiche",
            title: "Was kann gereinigt werden?",
            paragraphs: [
              "Je nach Objekt kommen Schaufenster, zugängliche Glasflächen, Glastüren und vereinbarte angrenzende Bereiche infrage. Rahmen und weitere Oberflächen werden nach Absprache berücksichtigt.",
            ],
          },
          {
            id: "intervalle",
            title: "Individuelle Reinigungsintervalle",
            paragraphs: [
              "Geschäftslage, Witterung und Kundenfrequenz beeinflussen den Reinigungsbedarf. Wir besprechen, ob eine einmalige Reinigung oder ein regelmäßiger Turnus zu Ihrem Betrieb passt.",
            ],
          },
        ],
        faqs: [
          {
            question: "Reinigen Sie Schaufenster von innen und außen?",
            answer:
              "Die zu reinigenden Seiten können nach Absprache festgelegt werden.",
          },
          {
            question: "Ist eine Reinigung hoher Glasfassaden möglich?",
            answer:
              "Das hängt von der Höhe, der Zugänglichkeit, den Arbeitsmitteln und den Sicherheitsanforderungen ab.",
          },
          {
            question: "Kann die Reinigung außerhalb der Öffnungszeiten stattfinden?",
            answer:
              "Gewünschte Zeitfenster können bei der Anfrage besprochen werden.",
          },
        ],
        cta: {
          title: "Jetzt Schaufensterreinigung anfragen",
          paragraphs: [
            "Für ein gepflegtes Erscheinungsbild Ihres Unternehmens: Kontaktieren Sie MK Reinigung und besprechen Sie die Möglichkeiten für Ihr Objekt in Rottweil und Umgebung.",
          ],
        },
        metaTitle: "Schaufenster- & Glasfassadenreinigung Rottweil | MK Reinigung",
        metaDescription:
          "Schaufenster- und Glasfassadenreinigung für geeignete Objekte in Rottweil und Umgebung. Individuelle Lösungen nach Zugänglichkeit und Bedarf.",
      },
      {
        id: "wintergarten-rahmen",
        slug: "wintergarten-rahmenreinigung",
        title: "Wintergarten- & Rahmenreinigung",
        shortDesc:
          "Wintergärten und Fensterrahmen erfordern je nach Bauart und Material unterschiedliche Vorgehensweisen. Wir besprechen, welche Glas-, Rahmen- und angrenzenden Flächen in die Reinigung aufgenommen werden können.",
          imageSrc: "/services/Wintergarten-Rahmenreinigung.jpeg",
          imageAlt: "Wintergarten- und Rahmenreinigung",
        heroTitle: "Wintergarten- & Rahmenreinigung in Rottweil",
        subtitle:
          "Gepflegte Glasflächen für helle und freundliche Räume",
        intro: [
          "Wintergärten und großflächige Fenster bieten viel Tageslicht, sind aber auch Witterung und Ablagerungen ausgesetzt. Besonders Rahmen, Kanten und angrenzende Bereiche können zusätzliche Pflege benötigen.",
          "MK Reinigung bietet individuell abgestimmte Reinigungsleistungen für geeignete Wintergärten und Fensterrahmen in Rottweil und Umgebung.",
        ],
        sections: [
          {
            id: "wintergarten",
            title: "Wintergartenreinigung nach Bedarf",
            paragraphs: [
              "Je nach Bauart und Zugänglichkeit können die vereinbarten Glasflächen gereinigt werden. Vorab klären wir, welche Bereiche erreichbar sind und welche Besonderheiten bei der Ausführung berücksichtigt werden müssen.",
            ],
          },
          {
            id: "rahmen",
            title: "Rahmen, Fensterbänke und angrenzende Bereiche",
            paragraphs: [
              "Rahmen und Fensterbänke bestehen aus unterschiedlichen Materialien und benötigen eine passende Behandlung. Welche Elemente gereinigt werden, legen wir im Leistungsumfang fest.",
            ],
          },
          {
            id: "materialien",
            title: "Materialgerechte Pflege",
            paragraphs: [
              "Beschichtungen, Dichtungen und empfindliche Oberflächen dürfen nicht mit beliebigen Mitteln behandelt werden. Wir berücksichtigen erkennbare Materialanforderungen und stimmen besondere Hinweise vor der Reinigung ab.",
            ],
          },
          {
            id: "zielgruppe",
            title: "Für Privatkunden und geeignete Gewerbeobjekte",
            paragraphs: [
              "Die Leistung eignet sich für Wintergärten, verglaste Anbauten und entsprechende Fensterbereiche. Umfangreiche oder schwer erreichbare Konstruktionen müssen im Einzelfall geprüft werden.",
            ],
          },
        ],
        faqs: [
          {
            question: "Wird der gesamte Wintergarten gereinigt?",
            answer:
              "Die Reinigung beschränkt sich auf die vorab vereinbarten und sicher zugänglichen Bereiche.",
          },
          {
            question: "Sind Rahmen eingeschlossen?",
            answer:
              "Ja, wenn sie ausdrücklich Bestandteil des Angebots sind.",
          },
          {
            question: "Wie wird der Preis ermittelt?",
            answer:
              "Maßgeblich sind Fläche, Bauart, Verschmutzung und Zugänglichkeit.",
          },
        ],
        cta: {
          title: "Wintergartenreinigung anfragen",
          paragraphs: [
            "Sie möchten Ihren Wintergarten oder Ihre Fensterrahmen reinigen lassen? Kontaktieren Sie MK Reinigung für eine individuelle Abstimmung in Rottweil und Umgebung.",
          ],
        },
        metaTitle: "Wintergarten- & Rahmenreinigung Rottweil | MK Reinigung",
        metaDescription:
          "Wintergarten- und Rahmenreinigung für geeignete Objekte in Rottweil und Umgebung. Individuell abgestimmte Leistungen für Glas, Rahmen und Fensterbänke.",
      },
    ],
  },
  {
    id: "grund",
    slug: "grund-spezialreinigung",
    number: "03",
    category: "Grund & Spezial",
    title: "Grund- & Spezialreinigung",
    subtitle: "Wenn eine normale Reinigung nicht mehr ausreicht.",
    heroTitle: "Grund- & Spezialreinigung in Rottweil",
    intro: [
      "Im Alltag entstehen Verschmutzungen, die sich durch regelmäßiges Reinigen nicht vollständig entfernen lassen. Nach Bau- und Renovierungsarbeiten oder bei stark beanspruchten Flächen ist häufig eine intensivere Reinigung erforderlich.",
      "MK Reinigung bietet Grund- und Spezialreinigungen für geeignete Objekte in Rottweil und Umgebung. Wir prüfen den Zustand der Flächen, besprechen das gewünschte Ergebnis und stimmen die erforderlichen Arbeiten individuell mit Ihnen ab.",
    ],
    sections: [
      {
        id: "bedeutung",
        title: "Was ist eine Grund- oder Spezialreinigung?",
        paragraphs: [
          "Die Grundreinigung geht über die regelmäßige Unterhaltsreinigung hinaus. Sie dient dazu, haftende Verschmutzungen und geeignete Rückstände gründlich zu entfernen.",
          "Spezialreinigungen werden für besondere Anforderungen eingesetzt, beispielsweise nach Bauarbeiten oder bei außergewöhnlich starken Verschmutzungen. Die geeignete Vorgehensweise hängt immer vom Material und vom Zustand der betroffenen Fläche ab.",
        ],
      },
      {
        id: "situationen",
        title: "Für welche Situationen ist eine intensive Reinigung sinnvoll?",
        paragraphs: [
          "Eine Grund- oder Spezialreinigung kann unter anderem vor einem Einzug, nach einer Renovierung, bei hartnäckigen Ablagerungen oder zur gründlichen Auffrischung geeigneter Flächen sinnvoll sein.",
          "Nicht jede Verschmutzung lässt sich vollständig entfernen. Deshalb beurteilen wir die Ausgangssituation und besprechen realistische Erwartungen vor Beginn der Arbeiten.",
        ],
      },
      {
        id: "materialgerecht",
        title: "Materialgerechte Reinigung statt pauschaler Behandlung",
        paragraphs: [
          "Bodenbeläge, Glas, Fliesen und andere Oberflächen reagieren unterschiedlich auf Reinigungsmittel und mechanische Verfahren. Eine geeignete Methode setzt voraus, dass Material und Verschmutzung richtig eingeschätzt werden.",
          "Besondere Rückstände wie Farb-, Kleber- oder Baustaubreste werden deshalb vorab besprochen. Nicht jedes Verfahren ist für jeden Untergrund geeignet.",
        ],
      },
      {
        id: "planung",
        title: "So planen wir Ihre Spezialreinigung",
        paragraphs: [
          "Zunächst klären wir, welche Flächen betroffen sind und wodurch die Verschmutzung entstanden ist. Anschließend stimmen wir die durchzuführenden Arbeiten und den möglichen Aufwand ab.",
          "Bei umfangreichen Objekten können eine Besichtigung oder zusätzliche Angaben zum Zustand der Flächen erforderlich sein. Sie erhalten ein Angebot auf Grundlage des besprochenen Leistungsumfangs.",
        ],
      },
    ],
    faqs: [
      {
        question: "Was ist der Unterschied zur Unterhaltsreinigung?",
        answer:
          "Die Unterhaltsreinigung erhält den laufenden Sauberkeitszustand. Die Grundreinigung ist eine intensivere, bei Bedarf durchgeführte Reinigung für haftende Verschmutzungen und geeignete Rückstände.",
      },
      {
        question: "Kann nach Renovierungsarbeiten gereinigt werden?",
        answer:
          "Ja, sofern die erforderlichen Arbeiten und Materialien für die vereinbarten Reinigungsverfahren geeignet sind. Umfang und Verschmutzung sollten vorab geklärt werden.",
      },
      {
        question: "Ist jede Verschmutzung vollständig entfernbar?",
        answer:
          "Nein. Das Ergebnis hängt unter anderem von der Art und Dauer der Verschmutzung, dem Material und möglichen Beschädigungen ab.",
      },
      {
        question: "Wie wird der Preis berechnet?",
        answer:
          "Wichtige Faktoren sind Flächengröße, Verschmutzungsgrad, Material, Zugänglichkeit und notwendiger Arbeitsaufwand.",
      },
    ],
    cta: {
      title: "Jetzt Grund- oder Spezialreinigung anfragen",
      paragraphs: [
        "Sie planen einen Einzug, eine Renovierung oder benötigen eine intensive Reinigung für Ihr Objekt?",
        "Kontaktieren Sie MK Reinigung. Wir besprechen die Ausgangssituation und prüfen, welche Reinigungslösung für Ihre Flächen geeignet ist.",
      ],
    },
    imageSrc: "/services/Grund-Spezialreinigung.jpeg",
    imageAlt: "Gründliche Grund- und Spezialreinigung eines Raumes",
    imagePosition: "right",
    metaTitle: "Grundreinigung & Baureinigung Rottweil | MK Reinigung",
    metaDescription:
      "Grundreinigung, Bodenreinigung und Bauendreinigung in Rottweil und Umgebung. Individuelle Lösungen für intensive Reinigungsarbeiten.",
    subServices: [
      {
        id: "bau-bauend",
        slug: "bauendreinigung",
        title: "Bau- & Bauendreinigung",
        shortDesc:
          "Nach Bau- und Renovierungsarbeiten bleiben häufig Staub, Materialrückstände und weitere Verschmutzungen zurück. Wir besprechen, welche Reinigungsarbeiten vor der Nutzung oder Übergabe erforderlich sind.",
          imageSrc: "/services/Bau-Bauendreinigung.jpeg",
          imageAlt: "Bau- und Bauendreinigung",
        heroTitle: "Bau- & Bauendreinigung in Rottweil",
        subtitle: "Sauberkeit nach Bauarbeiten und Renovierungen",
        intro: [
          "Nach einem Neubau, Umbau oder einer Renovierung bleiben häufig Staub und verschiedene Materialrückstände zurück. Vor der Nutzung oder Übergabe müssen geeignete Flächen gründlich gereinigt werden.",
          "MK Reinigung unterstützt Sie bei vereinbarten Reinigungsarbeiten nach Bau- und Renovierungsmaßnahmen in Rottweil und Umgebung.",
        ],
        sections: [
          {
            id: "umfang",
            title: "Was umfasst die Bauendreinigung?",
            paragraphs: [
              "Die Bauendreinigung erfolgt nach Abschluss der entsprechenden Bauarbeiten. Je nach Zustand des Objekts und Vereinbarung können Böden, zugängliche Oberflächen, Fenster und Sanitärbereiche gereinigt werden.",
              "Welche Rückstände entfernt werden können, hängt vom Material, vom Verschmutzungsgrad und von der notwendigen Reinigungsmethode ab.",
            ],
          },
          {
            id: "baufein",
            title: "Baugrob- und Baufeinreinigung unterscheiden",
            paragraphs: [
              "Während der Bauphase können grobe Verschmutzungen und lose Rückstände anfallen. Die Baufein- beziehungsweise Bauendreinigung konzentriert sich dagegen auf die gründliche Reinigung nach Abschluss der Arbeiten.",
              "Der erforderliche Umfang wird anhand des Baufortschritts und des tatsächlichen Zustands der Flächen festgelegt.",
            ],
          },
          {
            id: "uebergabe",
            title: "Reinigung vor Einzug oder Übergabe",
            paragraphs: [
              "Eine gründliche Reinigung kann helfen, ein Objekt für die vorgesehene Nutzung vorzubereiten. Wir besprechen, welche Räume und Oberflächen berücksichtigt werden sollen und welche Arbeiten noch von anderen Gewerken ausgeführt werden müssen.",
            ],
          },
          {
            id: "materialien",
            title: "Sorgfalt bei Baumaterialien und Rückständen",
            paragraphs: [
              "Farbspritzer, Klebereste, Zementschleier und andere Rückstände erfordern unterschiedliche Vorgehensweisen. Vor der Reinigung muss geprüft werden, welche Mittel und Verfahren für den jeweiligen Untergrund geeignet sind.",
              "Nicht jeder Rückstand kann ohne Risiko vollständig entfernt werden.",
            ],
          },
        ],
        faqs: [
          {
            question: "Wann sollte eine Bauendreinigung erfolgen?",
            answer:
              "In der Regel nach Abschluss der entsprechenden Bauarbeiten und sobald die Flächen für die geplante Reinigung geeignet sind.",
          },
          {
            question: "Werden Fenster mitgereinigt?",
            answer:
              "Das kann vereinbart werden und hängt von Verschmutzung und Zugänglichkeit ab.",
          },
          {
            question: "Ist eine Reinigung nach Renovierungen möglich?",
            answer:
              "Ja, geeignete Reinigungsarbeiten können nach vorheriger Abstimmung angefragt werden.",
          },
        ],
        cta: {
          title: "Bauendreinigung anfragen",
          paragraphs: [
            "Sie benötigen Unterstützung nach Bau- oder Renovierungsarbeiten? Kontaktieren Sie MK Reinigung und besprechen Sie Ihren Bedarf in Rottweil und Umgebung.",
          ],
        },
        metaTitle: "Bau- & Bauendreinigung Rottweil | MK Reinigung",
        metaDescription:
          "Bau- und Bauendreinigung nach Neubau, Umbau oder Renovierung in Rottweil und Umgebung. Individuell abgestimmte Reinigungsarbeiten vor Nutzung oder Übergabe.",
      },
      {
        id: "grund-boden",
        slug: "grund-bodenreinigung",
        title: "Grund- & Bodenreinigung",
        shortDesc:
          "Bodenflächen werden je nach Material und Beanspruchung unterschiedlich stark verschmutzt. Wir prüfen, welche intensive Reinigung für den jeweiligen Belag geeignet ist.",
          imageSrc: "/services/Grund-Bodenreinigung.jpeg",
          imageAlt: "Grund- und Bodenreinigung",
        heroTitle: "Grund- & Bodenreinigung in Rottweil",
        subtitle: "Intensive Pflege für beanspruchte Bodenflächen",
        intro: [
          "Böden werden täglich belastet. Mit der Zeit können sich haftende Verschmutzungen und Rückstände bilden, die durch die regelmäßige Reinigung allein nicht mehr ausreichend entfernt werden.",
          "MK Reinigung bietet Grund- und Bodenreinigung für geeignete Bodenflächen in Rottweil und Umgebung.",
        ],
        sections: [
          {
            id: "sinnvoll",
            title: "Wann ist eine Grundreinigung sinnvoll?",
            paragraphs: [
              "Eine intensive Bodenreinigung kann erforderlich sein, wenn sich Rückstände angesammelt haben oder eine Fläche gründlicher aufgearbeitet werden soll. Auch vor einem Einzug oder nach einer längeren Nutzungsphase kann eine solche Reinigung sinnvoll sein.",
            ],
          },
          {
            id: "bodenbelag",
            title: "Reinigung passend zum Bodenbelag",
            paragraphs: [
              "Fliesen, Stein, elastische Beläge und andere Bodenmaterialien benötigen unterschiedliche Reinigungsmethoden. Vor der Durchführung wird deshalb geprüft, welche Behandlung zum vorhandenen Untergrund passt.",
            ],
          },
          {
            id: "arbeiten",
            title: "Welche Arbeiten können dazugehören?",
            paragraphs: [
              "Je nach Bodenbelag und Auftrag können intensive Reinigungsarbeiten zur Entfernung geeigneter Verschmutzungen und Rückstände durchgeführt werden. Weitere Pflegeschritte oder eine Behandlung mit Schutzprodukten müssen separat vereinbart werden.",
            ],
          },
          {
            id: "zielgruppe",
            title: "Für Gewerbe und Privatkunden",
            paragraphs: [
              "Die Leistung eignet sich für geeignete Bodenflächen in Büros, Wohngebäuden, Geschäftsflächen und weiteren Objekten. Entscheidend sind Material, Zustand und Zugänglichkeit.",
            ],
          },
          {
            id: "vorbereitung",
            title: "Sorgfältige Vorbereitung",
            paragraphs: [
              "Vor einer intensiven Reinigung sollten vorhandene Schäden, empfindliche Stellen und besondere Materialeigenschaften berücksichtigt werden. Dadurch lässt sich besser einschätzen, welche Ergebnisse realistisch sind.",
            ],
          },
        ],
        faqs: [
          {
            question: "Kann jeder Boden grundgereinigt werden?",
            answer:
              "Die geeignete Methode hängt vom Bodenmaterial und dessen Zustand ab.",
          },
          {
            question: "Ist eine Schutzbehandlung enthalten?",
            answer:
              "Zusätzliche Pflege- oder Schutzbehandlungen sind nur enthalten, wenn sie ausdrücklich vereinbart wurden.",
          },
          {
            question: "Wie lange dauert die Reinigung?",
            answer:
              "Das hängt von Fläche, Zustand, Verfahren und erforderlichen Trocknungszeiten ab.",
          },
        ],
        cta: {
          title: "Jetzt Bodenreinigung anfragen",
          paragraphs: [
            "Sie möchten stark beanspruchte Bodenflächen gründlich reinigen lassen? Kontaktieren Sie MK Reinigung für eine individuelle Einschätzung und ein passendes Angebot.",
          ],
        },
        metaTitle: "Grund- & Bodenreinigung Rottweil | MK Reinigung",
        metaDescription:
          "Grund- und Bodenreinigung für geeignete Bodenflächen in Rottweil und Umgebung. Individuelle Einschätzung nach Material, Zustand und Zugänglichkeit.",
      },
      {
        id: "sonder-intensiv",
        slug: "sonder-intensivreinigung",
        title: "Sonder- & Intensivreinigung",
        shortDesc:
          "Wenn eine Fläche besondere Aufmerksamkeit benötigt, stimmen wir die Möglichkeiten individuell ab. Entscheidend sind die Art der Verschmutzung, die Materialverträglichkeit und der gewünschte Umfang.",
          imageSrc: "/services/Sonder-Intensivreinigung.jpeg",
          imageAlt: "Sonder- und Intensivreinigung",
        heroTitle: "Sonder- & Intensivreinigung in Rottweil",
        subtitle:
          "Individuelle Reinigung bei besonderen Anforderungen",
        intro: [
          "Manche Verschmutzungen erfordern mehr als eine regelmäßige Reinigung. Bei stark beanspruchten Oberflächen, hartnäckigen Ablagerungen oder besonderen Situationen ist eine individuelle Lösung gefragt.",
          "MK Reinigung prüft geeignete Sonder- und Intensivreinigungen für Objekte in Rottweil und Umgebung.",
        ],
        sections: [
          {
            id: "situationen",
            title: "Wann kommt eine Sonderreinigung infrage?",
            paragraphs: [
              "Eine Sonderreinigung kann sinnvoll sein, wenn ein Bereich außergewöhnlich stark verschmutzt ist, eine einmalige intensive Pflege benötigt oder nach einer besonderen Nutzung gründlich gereinigt werden soll.",
              "Welche Arbeiten möglich sind, hängt von der konkreten Verschmutzung und den vorhandenen Materialien ab.",
            ],
          },
          {
            id: "leistungsumfang",
            title: "Unser möglicher Leistungsumfang",
            paragraphs: [
              "Je nach Ausgangssituation können intensive Reinigungsarbeiten an geeigneten Bodenflächen und Oberflächen angefragt werden. Spezielle Rückstände und empfindliche Materialien werden vor der Ausführung beurteilt.",
              "Leistungen, für die besondere technische Ausstattung oder spezielle Fachkenntnisse erforderlich sind, müssen gesondert geprüft werden.",
            ],
          },
          {
            id: "planung",
            title: "Individuelle Planung statt Standardlösung",
            paragraphs: [
              "Bei Sonderreinigungen gibt es häufig keinen einheitlichen Arbeitsablauf. Wir klären, welche Flächen betroffen sind, welches Ergebnis gewünscht wird und welche Behandlung geeignet erscheint.",
            ],
          },
          {
            id: "zielgruppe",
            title: "Für geeignete Wohn- und Gewerbeobjekte",
            paragraphs: [
              "Ob in einem privaten Gebäude oder einer gewerblichen Immobilie: Wir prüfen Ihren Reinigungsbedarf und besprechen, ob wir die gewünschten Arbeiten im Rahmen unseres Leistungsangebots übernehmen können.",
            ],
          },
          {
            id: "grenzen",
            title: "Grenzen und Materialverträglichkeit",
            paragraphs: [
              "Nicht jede Verunreinigung lässt sich rückstandslos beseitigen. Bereits vorhandene Schäden, Verfärbungen und Materialveränderungen können das Ergebnis beeinflussen. Diese Punkte sollten vor Beginn besprochen werden.",
            ],
          },
        ],
        faqs: [
          {
            question: "Kann ich eine einmalige Sonderreinigung beauftragen?",
            answer:
              "Ja, eine einmalige Anfrage ist möglich. Die Durchführbarkeit wird anhand des Auftrags geprüft.",
          },
          {
            question: "Werden spezielle Flecken entfernt?",
            answer:
              "Teilen Sie uns mit, worum es sich handelt. Wir prüfen, welche Behandlung für das Material geeignet ist.",
          },
          {
            question: "Ist eine Vor-Ort-Besichtigung notwendig?",
            answer:
              "Bei umfangreichen oder schwer einzuschätzenden Aufgaben kann sie sinnvoll sein.",
          },
        ],
        cta: {
          title: "Sonderreinigung in Rottweil anfragen",
          paragraphs: [
            "Beschreiben Sie uns Ihre Situation und die betroffenen Flächen. MK Reinigung prüft den Bedarf und stimmt die möglichen Arbeiten mit Ihnen ab.",
          ],
        },
        metaTitle: "Sonder- & Intensivreinigung Rottweil | MK Reinigung",
        metaDescription:
          "Sonder- und Intensivreinigung für geeignete Wohn- und Gewerbeobjekte in Rottweil und Umgebung. Individuelle Prüfung nach Verschmutzung und Material.",
      },
    ],
  },
];

export const getServiceBySlug = (slug: string) =>
  servicesData.find((service) => service.slug === slug);

export const getSubServiceBySlug = (serviceSlug: string, subSlug: string) => {
  const service = getServiceBySlug(serviceSlug);
  const subService = service?.subServices.find((sub) => sub.slug === subSlug);

  return service && subService ? { service, subService } : undefined;
};
