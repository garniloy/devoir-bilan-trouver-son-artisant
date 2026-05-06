// ─── Composant : formulaire de contact ───────────────────────────────────────
import React, { useState } from 'react';
import { Row, Col } from 'react-bootstrap';
import type { ContactFormData } from '../types/Index';
import '../styles/ContactForm.css'
interface ContactFormProps {
  artisanEmail: string;
  artisanNom: string;
}

const EMPTY: ContactFormData = { nom: '', email: '', objet: '', message: '' };

const ContactForm: React.FC<ContactFormProps> = ({ artisanEmail, artisanNom }) => {
  const [form, setForm] = useState<ContactFormData>(EMPTY);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError(null);
  };

  const validate = (): boolean => {
    if (!form.nom.trim()) { setError('Veuillez saisir votre nom.'); return false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('Veuillez saisir un e-mail valide.'); return false;
    }
    if (!form.objet.trim()) { setError("Veuillez saisir l'objet."); return false; }
    if (!form.message.trim()) { setError('Veuillez saisir votre message.'); return false; }
    return true;
  };

  /**
   * Envoi via mailto: (solution client-only).
   * À remplacer par un appel API backend si une route d'envoi d'e-mail est ajoutée.
   */
  const handleSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (!validate()) return;

    const mailto =
      `mailto:${artisanEmail}` +
      `?subject=${encodeURIComponent(form.objet)}` +
      `&body=${encodeURIComponent(
        `Bonjour ${artisanNom},\n\nNom : ${form.nom}\nE-mail : ${form.email}\n\n${form.message}`
      )}`;

    window.location.href = mailto;
    setSubmitted(true);
    setForm(EMPTY);
  };

  if (submitted) {
    return (
      <div className="contact-success" role="status" aria-live="polite">
        <p>Votre client de messagerie s'est ouvert. Merci !</p>
        <button
          className="btn-contact-reset"
          onClick={() => setSubmitted(false)}
        >
          Envoyer un autre message
        </button>
      </div>
    );
  }

  return (
    <div className="contact-form-wrapper">
      {/* Les erreurs de validation */}
      {error && (
        <p className="contact-error" role="alert">
          {error}
        </p>
      )}

      <Row className="g-3 justify-content-center">
        <Col xs={12} md={8} lg={6}>
          <label htmlFor="contact-nom" className="visually-hidden">Votre nom</label>
          <input
            id="contact-nom"
            name="nom"
            type="text"
            className="contact-input"
            placeholder="Tapez votre nom ici"
            value={form.nom}
            onChange={handleChange}
            autoComplete="name"
            required
            aria-required="true"
          />
        </Col>

        <Col xs={12} md={8} lg={6}>
          <label htmlFor="contact-email" className="visually-hidden">Votre e-mail</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            className="contact-input"
            placeholder="Tapez votre e-mail ici"
            value={form.email}
            onChange={handleChange}
            autoComplete="email"
            required
            aria-required="true"
          />
        </Col>

        <Col xs={12} md={8} lg={6}>
          <label htmlFor="contact-objet" className="visually-hidden">Objet du message</label>
          <input
            id="contact-objet"
            name="objet"
            type="text"
            className="contact-input"
            placeholder="Tapez l'objet de votre message ici"
            value={form.objet}
            onChange={handleChange}
            required
            aria-required="true"
          />
        </Col>

        <Col xs={12} md={8} lg={6}>
          <label htmlFor="contact-message" className="visually-hidden">Votre message</label>
          <textarea
            id="contact-message"
            name="message"
            className="contact-textarea"
            placeholder="Tapez votre message ici"
            rows={6}
            value={form.message}
            onChange={handleChange}
            required
            aria-required="true"
          />
        </Col>

        {/* Bouton envoyer */}
        <Col xs={12} md={8} lg={6} className="text-end">
          <button
            type="button"
            className="btn-contact-send"
            onClick={handleSubmit}
            aria-label="Envoyer le message"
          >
            {/* Emplacement icône envoi — remplacez par votre <img> */}
            <span aria-hidden="true" className="send-icon">➤</span>
            <span className="ms-2">envoyer</span>
          </button>
        </Col>
      </Row>
    </div>
  );
};

export default ContactForm;