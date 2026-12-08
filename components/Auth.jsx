"use client";
import { useState } from "react";
import { Header } from "./ui";

/* Anmelden / Registrieren. onSubmit(name, passwort) gibt bei Fehler einen Text zurück, sonst nichts. */
export default function Auth({ mode, onBack, onSwitch, onSubmit, hint, onPrivacy }) {
  const signup = mode === "signup";
  const [name, setName] = useState("");
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    if (busy) return;
    if (!name.trim() || !pw) return setErr("Bitte gib Profilnamen und Passwort ein.");
    if (signup && pw !== pw2) return setErr("Die Passwörter stimmen nicht überein.");
    setBusy(true); setErr("");
    let msg;
    try { msg = await onSubmit(name.trim(), pw); }
    catch (e) { console.warn(e); msg = "Das hat leider nicht geklappt. Bitte versuche es noch einmal."; }
    if (msg) { setErr(msg); setBusy(false); }
  }

  return (
    <form className="stack" onSubmit={submit} noValidate>
      <Header title={signup ? "Konto erstellen" : "Anmelden"} onBack={onBack} />
      <h1>{signup ? "Neues Konto" : "Willkommen zurück"}</h1>
      <p className="muted">{signup ? "Mit einem Konto bleiben Plan, Buddy und Freunde auf jedem Gerät erhalten." : "Melde dich an, dann laden wir deinen Plan, deinen Buddy und deine Freunde."}</p>
      {hint && <p className="small">{hint}</p>}
      <div className="stack-sm">
        <label className="label" htmlFor="auth-name">Profilname</label>
        <input id="auth-name" className="field" value={name} maxLength={24} autoComplete="username" autoCapitalize="none" spellCheck={false} onChange={(e) => { setName(e.target.value); setErr(""); }} />
        {signup && <p className="muted small">3 bis 24 Zeichen: Buchstaben, Zahlen, Punkt, Bindestrich, Unterstrich.</p>}
      </div>
      <div className="stack-sm">
        <label className="label" htmlFor="auth-pw">Passwort</label>
        <input id="auth-pw" className="field" type="password" value={pw} maxLength={128} autoComplete={signup ? "new-password" : "current-password"} onChange={(e) => { setPw(e.target.value); setErr(""); }} />
        {signup && <p className="muted small">Mindestens 8 Zeichen. Wir speichern nur einen gesalzenen Hash, nie das Passwort selbst.</p>}
      </div>
      {signup && (
        <div className="stack-sm">
          <label className="label" htmlFor="auth-pw2">Passwort wiederholen</label>
          <input id="auth-pw2" className="field" type="password" value={pw2} maxLength={128} autoComplete="new-password" onChange={(e) => { setPw2(e.target.value); setErr(""); }} />
        </div>
      )}
      {err && <p className="err" role="alert">{err}</p>}
      {signup && <p className="muted small">Mit dem Erstellen des Kontos gilt unsere <button type="button" className="linkbtn inline" onClick={onPrivacy}>Datenschutzerklärung</button>.</p>}
      <button className="btn" type="submit" disabled={busy}>{busy ? "Einen Moment …" : signup ? "Konto erstellen" : "Anmelden"}</button>
      <p className="center-text small muted">{signup ? "Schon ein Konto?" : "Noch kein Konto?"} <button type="button" className="linkbtn inline" onClick={onSwitch}>{signup ? "Anmelden" : "Registrieren"}</button></p>
    </form>
  );
}
