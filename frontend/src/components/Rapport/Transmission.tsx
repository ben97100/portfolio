import { useState, type ChangeEvent, type FormEvent } from 'react';
import { envoyerMessage } from '../../data/api';
import type { ChampsContact, Langue, ResultatEnvoi } from '../../types';
import { EMAIL } from './contact';

const TEXTES = {
  fr: {
    titre: 'Transmission',
    sous: 'Canal sécurisé vers le sujet',
    nom: 'Nom', email: 'E-mail', message: 'Message',
    envoyer: 'Transmettre le message',
    envoi: 'Transmission…',
    etats: {
      ok: 'Message transmis. Je réponds sous quelques jours.',
      invalide: 'Vérifie les champs : un e-mail valide et un message d’au moins 10 caractères.',
      trop: 'Trop de messages envoyés depuis ta connexion. Réessaie dans une heure.',
      erreur: 'Le serveur ne répond pas. Écris-moi directement à ',
    },
    piege: 'Ne pas remplir ce champ',
  },
  en: {
    titre: 'Transmission',
    sous: 'Secure channel to the subject',
    nom: 'Name', email: 'Email', message: 'Message',
    envoyer: 'Send the message',
    envoi: 'Sending…',
    etats: {
      ok: 'Message sent. I will reply within a few days.',
      invalide: 'Check the fields: a valid email and a message of at least 10 characters.',
      trop: 'Too many messages from your connection. Try again in an hour.',
      erreur: 'The server is not responding. Write to me directly at ',
    },
    piege: 'Do not fill in this field',
  },
};

const VIDE: ChampsContact = { name: '', email: '', message: '', website: '' };

export default function Transmission({ language }: { language: Langue }) {
  const t = TEXTES[language];
  const [champs, setChamps] = useState<ChampsContact>(VIDE);
  const [etat, setEtat] = useState<ResultatEnvoi | 'repos' | 'envoi'>('repos');

  const changer = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setChamps((c) => ({ ...c, [e.target.name]: e.target.value }));

  async function soumettre(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setEtat('envoi');
    const resultat = await envoyerMessage(champs);
    setEtat(resultat);
    if (resultat === 'ok') setChamps(VIDE);
  }

  return (
    <section id="transmission" className="r-section" aria-labelledby="transmission-titre">
      <div className="r-head">
        <h2 id="transmission-titre" className="display">{t.titre}</h2>
        <p>{t.sous}</p>
      </div>
      <form className="r-form" onSubmit={soumettre} noValidate={false}>
        <div className="r-form__ligne">
          <label>
            <span>{t.nom}</span>
            <input name="name" value={champs.name} onChange={changer} required maxLength={100} autoComplete="name" />
          </label>
          <label>
            <span>{t.email}</span>
            <input name="email" type="email" value={champs.email} onChange={changer} required maxLength={254} autoComplete="email" />
          </label>
        </div>
        <label>
          <span>{t.message}</span>
          <textarea name="message" value={champs.message} onChange={changer} required minLength={10} maxLength={5000} rows={6} />
        </label>
        {/* Champ piège : invisible pour les humains, rempli par les robots qui sont alors ignorés. */}
        <label className="r-piege" aria-hidden="true">
          {t.piege}
          <input name="website" value={champs.website} onChange={changer} tabIndex={-1} autoComplete="off" />
        </label>
        <div className="r-form__bas">
          <button type="submit" className="r-btn r-btn--plein" disabled={etat === 'envoi'}>
            {etat === 'envoi' ? t.envoi : t.envoyer}
          </button>
          {etat !== 'repos' && etat !== 'envoi' && (
            <p role={etat === 'ok' ? 'status' : 'alert'} className={`r-form__etat r-form__etat--${etat === 'ok' ? 'ok' : 'ko'}`}>
              {t.etats[etat]}
              {etat === 'erreur' && <a href={`mailto:${EMAIL}`}>{EMAIL}</a>}
            </p>
          )}
        </div>
      </form>
    </section>
  );
}
