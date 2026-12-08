/* Wissensbasis: Worauf Plan, Begründungen und KI-Antworten beruhen.
   Stand 8.12.2026. Jede Regel in lib/plan.js ist hier einer Quelle zugeordnet oder als eigene Vorsichtsregel gekennzeichnet. */

export const SOURCES = {
  who: {
    short: "WHO 2020",
    org: "Weltgesundheitsorganisation (WHO)",
    title: "WHO Guidelines on Physical Activity and Sedentary Behaviour",
    year: 2020,
    url: "https://www.ncbi.nlm.nih.gov/books/NBK566048/",
    what: "Internationale Bewegungsempfehlungen für alle Altersgruppen.",
  },
  acsm: {
    short: "ACSM 2026",
    org: "American College of Sports Medicine (ACSM)",
    title: "Position Stand: Resistance Training Prescription for Muscle Function, Hypertrophy, and Physical Performance in Healthy Adults",
    year: 2026,
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12965823",
    cite: "Currier BS, … Phillips SM. Med Sci Sports Exerc. 2026;58(4):851–872. doi:10.1249/MSS.0000000000003897",
    what: "Auswertung von 137 systematischen Übersichtsarbeiten mit über 30.000 Teilnehmenden zu Krafttraining bei gesunden Erwachsenen.",
  },
};

/* Grundsätze, die für jeden Plan gelten (Seite „Worauf unser Plan beruht“) */
export const PRINCIPLES = [
  { text: "Dranbleiben schlägt den perfekten Plan: Der größte Effekt entsteht beim Schritt von keinem zu regelmäßigem Krafttraining.", src: ["acsm"] },
  { text: "Alle großen Muskelgruppen an mindestens 2 Tagen pro Woche kräftigen.", src: ["who", "acsm"] },
  { text: "2 bis 3 Sätze pro Übung reichen für deutliche Kraftzuwächse.", src: ["acsm"] },
  { text: "Anstrengung zählt mehr als das genaue Gewicht: Muskeln wachsen bei leichten und schweren Gewichten ähnlich, wenn die Sätze fordernd sind. Bis zum völligen Muskelversagen musst du nicht gehen.", src: ["acsm"] },
  { text: "Über den vollen Bewegungsumfang trainieren und wichtige Übungen an den Anfang stellen.", src: ["acsm"] },
  { text: "Ohne Studio geht es auch: Körpergewicht, Bänder und Heimtraining verbessern Kraft nachweislich.", src: ["acsm"] },
  { text: "Langfristig steigern: Für weiteren Fortschritt muss die Belastung mit der Zeit wachsen. Dafür gibt es den Check-in nach jedem Training.", src: ["acsm"] },
  { text: "Langes Sitzen begrenzen.", src: ["who"] },
];

/* Was wir selbst festgelegt haben (ehrlich gekennzeichnet) */
export const OWN_RULES = [
  "Die Wiederholungsbereiche je Ziel (z. B. 8-12 bei Muskelaufbau) und die Pausenlängen sind unsere Umsetzung. Laut ACSM wirken viele Bereiche, und die Pausenlänge beeinflusst den Kraftzuwachs kaum.",
  "Ab 50 Jahren oder einem BMI ab 30 lassen wir Ausfallschritte weg und planen etwas längere Pausen. Das ist eine Vorsichtsregel von uns, keine Vorgabe der Leitlinien: Laut ACSM ist Krafttraining für gesunde Erwachsene jeden Alters sicher.",
  "Die Mobilitätsübung zu Beginn bei viel Sitzen ist unsere Ergänzung zur WHO-Empfehlung, Sitzzeit zu begrenzen.",
  "Den Trainingsaufbau wählen wir automatisch nach deinen Trainingstagen, damit jede Muskelgruppe mindestens 2× pro Woche trainiert wird (WHO, ACSM). Einsteiger müssen das nicht selbst entscheiden. Push, Pull, Beine gibt es als Belohnung ab Level 5, aber nur ab 6 Trainingstagen, weil sonst jede Muskelgruppe nur 1× pro Woche dran wäre. 4er- und 5er-Split sind für Fortgeschrittene vorgesehen und noch gesperrt.",
];

/* Passende Grundsätze für einen konkreten Plan (Karte „Worauf dein Plan beruht“) */
export function planBasis(a, split = "ganz", splitDays = 1) {
  const days = +a.days;
  const out = [];
  if (days >= 2 && (split === "ganz" || days >= 2 * splitDays)) out.push({ text: "Jede Muskelgruppe wird mindestens 2× pro Woche trainiert.", src: ["who", "acsm"] });
  else if (split !== "ganz") out.push({ text: `Bei ${days} Trainings im Split trainierst du jede Muskelgruppe nur 1× pro Woche. Empfohlen sind mindestens 2×; Ganzkörper schafft das mit weniger Tagen.`, src: ["who", "acsm"], warn: true });
  else out.push({ text: "Empfohlen sind mindestens 2 Krafttrainings pro Woche. 1 Training ist ein guter Einstieg; steigere dich, wenn es passt.", src: ["who"], warn: true });
  out.push({ text: "2 bis 3 Sätze pro Übung reichen für deutliche Kraftzuwächse.", src: ["acsm"] });
  out.push({ text: "Die letzten Wiederholungen sollen anstrengend sein, aber sauber gehen. Bis zum Muskelversagen musst du nicht.", src: ["acsm"] });
  if (a.goal === "muskel") out.push({ text: "Für Muskelaufbau zählt das Wochenvolumen: rund 10 Sätze pro Muskelgruppe und Woche sind ein gutes Ziel.", src: ["acsm"] });
  if (a.loc !== "gym") out.push({ text: "Training mit Körpergewicht und zuhause verbessert Kraft nachweislich.", src: ["acsm"] });
  if (a.work === "sitzend") out.push({ text: "Die Mobilitätsübung zum Start gleicht langes Sitzen aus (WHO: Sitzzeit begrenzen; die Übung selbst ist unsere Ergänzung).", src: ["who"] });
  if (+a.age >= 65) out.push({ text: "Ab 65 empfiehlt die WHO zusätzlich an 3 Tagen pro Woche Gleichgewichtstraining, z. B. Einbeinstand oder Tanzen.", src: ["who"] });
  return out;
}

/* Kurzfassung für die KI-Prompts: die KI soll sich nur darauf stützen */
export const KNOWLEDGE_PROMPT = `Wissensbasis (nur darauf stützen, keine anderen Quellen erfinden):
${PRINCIPLES.map((p) => `- ${p.text} [${p.src.map((s) => SOURCES[s].short).join(", ")}]`).join("\n")}
Eigene Regeln der App:
${OWN_RULES.map((r) => `- ${r}`).join("\n")}
Wenn eine Frage über diese Wissensbasis hinausgeht, sag das offen, statt etwas zu behaupten. Nenne beim Begründen die Quelle in Klammern, z. B. (WHO 2020) oder (ACSM 2026).`;
