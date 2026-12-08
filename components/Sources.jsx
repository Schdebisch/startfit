import { SOURCES, PRINCIPLES, OWN_RULES } from "../lib/sources";
import { Header } from "./ui";

/* Kleine Quellenangabe hinter einer Aussage, z. B. „WHO 2020 · ACSM 2026“ */
export function SrcTag({ src, onOpen }) {
  return (
    <button type="button" className="linkbtn small src-tag" onClick={onOpen} aria-label={`Quelle: ${src.map((s) => SOURCES[s].short).join(", ")}`}>
      {src.map((s) => SOURCES[s].short).join(" · ")}
    </button>
  );
}

/* Seite „Worauf unser Plan beruht“ */
export function Sources({ back }) {
  return (
    <div className="stack legal">
      <Header title="Quellen" onBack={back} />
      <h1>Worauf unser Plan beruht</h1>
      <p>Im Netz sagt jeder etwas anderes. BuddyFit stützt sich deshalb nur auf zwei anerkannte Quellen: die Bewegungsempfehlungen der Weltgesundheitsorganisation und die aktuelle Krafttraining-Leitlinie des American College of Sports Medicine.</p>

      <h3>Unsere Quellen</h3>
      {Object.values(SOURCES).map((s) => (
        <div key={s.short} className="card">
          <b>{s.org}</b>
          <p className="small">{s.title} ({s.year})</p>
          <p className="muted small">{s.what}{s.cite ? ` ${s.cite}` : ""}</p>
          <a className="linkbtn small" href={s.url} target="_blank" rel="noopener noreferrer">Quelle öffnen</a>
        </div>
      ))}

      <h3>Die Grundsätze</h3>
      <ul className="bullets">
        {PRINCIPLES.map((p) => <li key={p.text}>{p.text} <span className="muted small">({p.src.map((s) => SOURCES[s].short).join(", ")})</span></li>)}
      </ul>

      <h3>Was wir selbst festgelegt haben</h3>
      <p className="small">Leitlinien geben einen Rahmen vor, keine fertigen Pläne. Diese Punkte haben wir selbst entschieden:</p>
      <ul className="bullets">{OWN_RULES.map((r) => <li key={r}>{r}</li>)}</ul>

      <p className="help small">BuddyFit ersetzt keine ärztliche Beratung. Bei Schmerzen, Vorerkrankungen oder Unsicherheit sprich vor dem Training mit einer Ärztin oder einem Arzt.</p>
    </div>
  );
}
