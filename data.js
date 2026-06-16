/* Florence Doré — Prototype · données fictives (pas de vraie base) */
const DB = {
  stewards: [
    { id: "s1", name: "Farell T. Lacava", role: "Steward", rating: 4.9, jobs: 12, phone: "+49 151 ...", city: "Düsseldorf" },
    { id: "s2", name: "Lena Hoffmann", role: "Hostess", rating: 4.8, jobs: 9, phone: "+49 160 ...", city: "Köln" },
    { id: "s3", name: "Marco Bianchi", role: "Steward", rating: 4.6, jobs: 21, phone: "+49 152 ...", city: "Düsseldorf" },
    { id: "s4", name: "Aylin Demir", role: "Teamlead", rating: 5.0, jobs: 34, phone: "+49 157 ...", city: "Essen" },
    { id: "s5", name: "Jonas Weber", role: "Steward", rating: 4.3, jobs: 5, phone: "+49 176 ...", city: "Neuss" },
    { id: "s6", name: "Sofia Rossi", role: "Hostess", rating: 4.7, jobs: 14, phone: "+49 159 ...", city: "Köln" },
  ],

  projects: [
    {
      id: "p1", seed: 1, gallery: 6,
      name: "Rolex Testimonee Dinner", client: "Rolex",
      date: "19–20 juin 2026", location: "Schloss Bensberg, Bergisch Gladbach",
      status: "confirmed", crewNeeded: 8, crewConfirmed: 6,
      dresscode: "Noir, sobre · gants blancs fournis",
      logistics: {
        accommodation: "Hotel Mercure, Bensberg · chambre double · check-in dès 14:00",
        meeting: "Entrée personnel Sud, 18/06 à 15:00",
        transit: "Transports : S11 jusqu'à Bensberg, puis bus 426 (arrêt Schloss). Frais remboursés.",
        parking: "Parking staff P3, code 4471",
      },
      documents: [
        { name: "Briefing & déroulé.pdf", kind: "Briefing", added: "il y a 6 j" },
        { name: "Contrat (cadre).pdf", kind: "Contrat", added: "il y a 6 j" },
        { name: "Plan du château.png", kind: "Plan", added: "il y a 4 j" },
      ],
      team: [
        { id: "s4", name: "Aylin Demir", role: "Teamlead", place: "Accueil / Foyer", shift: "15:00–23:30", breakT: "19:00 (30')", wage: "320 €", status: "confirmed" },
        { id: "s1", name: "Farell T. Lacava", role: "Steward", place: "Salle de banquet A", shift: "16:00–23:30", breakT: "19:30 (30')", wage: "260 €", status: "confirmed" },
        { id: "s3", name: "Marco Bianchi", role: "Steward", place: "Salle de banquet A", shift: "16:00–23:30", breakT: "19:30 (30')", wage: "260 €", status: "confirmed" },
        { id: "s2", name: "Lena Hoffmann", role: "Hostess", place: "Accueil / Foyer", shift: "16:00–22:00", breakT: "19:00 (30')", wage: "240 €", status: "confirmed" },
        { id: "s6", name: "Sofia Rossi", role: "Hostess", place: "Vestiaire", shift: "16:00–23:30", breakT: "20:00 (30')", wage: "240 €", status: "confirmed" },
        { id: "s5", name: "Jonas Weber", role: "Steward", place: "Bar terrasse", shift: "17:00–23:30", breakT: "20:30 (30')", wage: "240 €", status: "invited" },
      ],
      info: [
        "Arrivée autonome avant le 18/06 15:00 à l'entrée personnel Sud.",
        "Salaire versé 14 jours après l'événement.",
        "En cas de retard, appeler immédiatement la cheffe d'équipe Aylin.",
      ],
    },
    {
      id: "p2", seed: 2, gallery: 0,
      name: "Vogue Summer Gala", client: "Condé Nast",
      date: "04 juillet 2026", location: "Kunstpalast, Düsseldorf",
      status: "planning", crewNeeded: 14, crewConfirmed: 5,
      dresscode: "All Black · élégant",
      logistics: {
        accommodation: "Pas d'hébergement (local).",
        meeting: "Entrée artistes, 04/07 à 14:00",
        transit: "U70/U76 jusqu'à Tonhalle/Ehrenhof, 3 min à pied.",
        parking: "Pas de parking staff — transports conseillés.",
      },
      documents: [{ name: "Save-the-Date équipe.pdf", kind: "Info", added: "il y a 2 j" }],
      team: [
        { id: "s4", name: "Aylin Demir", role: "Teamlead", place: "Coordination", shift: "14:00–01:00", breakT: "19:00 (45')", wage: "390 €", status: "confirmed" },
        { id: "s6", name: "Sofia Rossi", role: "Hostess", place: "Accueil VIP", shift: "16:00–00:00", breakT: "20:00 (30')", wage: "300 €", status: "confirmed" },
        { id: "s2", name: "Lena Hoffmann", role: "Hostess", place: "Accueil VIP", shift: "16:00–00:00", breakT: "20:00 (30')", wage: "300 €", status: "invited" },
        { id: "s1", name: "Farell T. Lacava", role: "Steward", place: "Accueil VIP", shift: "16:00–00:00", breakT: "20:00 (30')", wage: "300 €", status: "invited" },
      ],
      info: ["Dress code strict : tout noir, chaussures fermées.", "Photos interdites en intérieur."],
    },
    {
      id: "p3", seed: 3, gallery: 24,
      name: "Mercedes EQ Launch", client: "Mercedes-Benz",
      date: "22 mai 2026", location: "MOTORWORLD, Köln",
      status: "done", crewNeeded: 10, crewConfirmed: 10,
      dresscode: "Business · tenue fournie",
      logistics: { accommodation: "—", meeting: "—", transit: "—", parking: "—" },
      documents: [{ name: "Décompte.pdf", kind: "Contrat", added: "il y a 3 sem." }],
      team: [],
      info: ["Événement terminé. Retours reçus."],
    },
    {
      id: "p6", seed: 4, gallery: 32,
      name: "Dior Croisière — Venise", client: "Dior",
      date: "25 mai – 02 juin 2026", location: "Venise, Italie",
      status: "done", crewNeeded: 18, crewConfirmed: 18,
      dresscode: "Total look noir · fourni par la Maison",
      logistics: {
        accommodation: "Hôtel partenaire, Lido di Venezia · 8 nuits",
        meeting: "Embarcadère privé, 25/05 à 10:00",
        transit: "Vol jusqu'à Venise (VCE), puis vaporetto + navette privée.",
        parking: "—",
      },
      documents: [
        { name: "Décompte final.pdf", kind: "Contrat", added: "il y a 1 sem." },
        { name: "Briefing croisière.pdf", kind: "Briefing", added: "il y a 4 sem." },
      ],
      team: [],
      info: ["Événement terminé (8 jours). 32 photos ajoutées par l'équipe.", "Salaires versés."],
    },
  ],

  jobBoard: [
    { id: "p2", name: "Vogue Summer Gala", date: "04 juillet 2026", location: "Kunstpalast, Düsseldorf", wage: "300 €", role: "Steward", invited: true },
    { id: "p4", name: "Audi Dealer Congress", date: "11 juillet 2026", location: "Messe Düsseldorf", wage: "dès 250 €", role: "Steward", invited: false },
    { id: "p5", name: "Mariage privé (NDA)", date: "26 juillet 2026", location: "Région de Cologne", wage: "dès 280 €", role: "Steward", invited: false },
  ],

  // Historique des missions (steward s1)
  history: [
    { project: "Mercedes EQ Launch", client: "Mercedes-Benz", date: "22 mai 2026", place: "Accueil", wage: "260 €", rating: 5 },
    { project: "BMW Driving Experience", client: "BMW", date: "08 mai 2026", place: "VIP", wage: "280 €", rating: 5 },
    { project: "Art Düsseldorf", client: "Art Düsseldorf", date: "12 avril 2026", place: "Vestiaire", wage: "220 €", rating: 4 },
    { project: "Davidoff Cigar Night", client: "Davidoff", date: "29 mars 2026", place: "Lounge", wage: "240 €", rating: 5 },
  ],

  chat: {
    official: [
      { who: "Aylin Demir", role: "Teamlead", time: "09:12", text: "Bonjour à tous ! Le briefing pour Bensberg est en ligne — à lire avant mercredi.", me: false },
      { who: "Lena Hoffmann", role: "Hostess", time: "09:20", text: "Lu ✓ Question : y a-t-il un point de rendez-vous pour le trajet ?", me: false },
      { who: "Aylin Demir", role: "Teamlead", time: "09:24", text: "Départ de Düsseldorf : RDV 13:30 gare centrale (voie 16).", me: false },
      { who: "Farell T. Lacava", role: "Steward", time: "09:31", text: "Parfait, 13:30 gare centrale. Merci !", me: true },
    ],
    casual: [
      { who: "Marco Bianchi", role: "Steward", time: "21:40", text: "Quelqu'un pour un café après le brief demain ? ☕", me: false },
      { who: "Sofia Rossi", role: "Hostess", time: "21:44", text: "Moi ! 😄", me: false },
      { who: "Farell T. Lacava", role: "Steward", time: "21:50", text: "Count me in 🙌", me: true },
    ],
  },

  feedbackToSteward: [
    { from: "Aylin Demir (Teamlead)", project: "Mercedes EQ Launch", rating: 5, text: "Excellente présentation, très fiable. Avec plaisir à nouveau." },
    { from: "Florence Doré", project: "BMW Driving Experience", rating: 5, text: "Ponctuel, professionnel, très soigné." },
  ],
  feedbackFromSteward: [
    { project: "Mercedes EQ Launch", rating: 4, text: "Bonne organisation sur place. Les pauses pourraient être mieux communiquées." },
  ],
};
