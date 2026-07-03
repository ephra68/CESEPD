import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { contactService } from '../features/contact/services/contactService';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const mutation = useMutation({
    mutationFn: (data: typeof form) => contactService.submit(data),
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate(form, {
      onSuccess: () => {
        setForm({ name: '', email: '', phone: '', subject: '', message: '' });
      },
    });
  };

  return (
    <div className="page-contact">
      <section className="page-hero">
        <div className="container">
          <h1>Contact</h1>
          <p className="lead">N'hésitez pas à nous contacter</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split">
            <div>
              <h2>Envoyez-nous un message</h2>

              {mutation.isSuccess && (
                <div className="alert alert-success">
                  Votre message a été envoyé avec succès. Nous vous répondrons dans les plus brefs délais.
                </div>
              )}

              {mutation.isError && (
                <div className="alert alert-error">
                  Une erreur est survenue. Veuillez réessayer.
                </div>
              )}

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name">Nom complet *</label>
                  <input
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email">Email *</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Téléphone</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Sujet *</label>
                  <input
                    id="subject"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    value={form.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={mutation.isPending}
                >
                  {mutation.isPending ? 'Envoi en cours…' : 'Envoyer'}
                </button>
              </form>
            </div>

            <div className="contact-info">
              <h2>Nos coordonnées</h2>
              <div className="contact-details">
                <div className="contact-item">
                  <strong>Adresse</strong>
                  <p>N'Djaména, Tchad</p>
                </div>
                <div className="contact-item">
                  <strong>Téléphone</strong>
                  <p>+235 XX XX XX XX</p>
                </div>
                <div className="contact-item">
                  <strong>Email</strong>
                  <p>contact@cesepd.com</p>
                </div>
                <div className="contact-item">
                  <strong>Horaires</strong>
                  <p>Lun-Ven: 08:00 - 17:00</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}