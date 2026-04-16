import React, { useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { Button } from '../components/ui/Button';
import styles from './Contact.module.css';

export const Contact: React.FC = () => {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    
    // Simulate API call
    setTimeout(() => {
      setFormStatus('success');
      // Reset form after a while
      setTimeout(() => setFormStatus('idle'), 5000);
    }, 1500);
  };

  return (
    <section id="contacto" className={styles.section}>
      <div className={`container ${styles.container}`}>
        <div className={styles.info}>
          <h2 className={styles.title}>Hablemos de tu próximo movimiento</h2>
          <p className={styles.subtitle}>
            Ya sea que busques invertir, vender o simplemente asesorarte, nuestro equipo de expertos está listo para ayudarte.
          </p>

          <div className={styles.contactDetails}>
            <div className={styles.contactItem}>
              <div className={styles.iconWrapper}><MapPin size={24} /></div>
              <div>
                <h4>Oficina Central</h4>
                <p>Av. del Libertador 1234, CABA</p>
              </div>
            </div>
            <div className={styles.contactItem}>
              <div className={styles.iconWrapper}><Phone size={24} /></div>
              <div>
                <h4>Teléfono</h4>
                <p>+54 9 11 1234-5678</p>
              </div>
            </div>
            <div className={styles.contactItem}>
              <div className={styles.iconWrapper}><Mail size={24} /></div>
              <div>
                <h4>Email</h4>
                <p>contacto@alturarealestate.com</p>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.formWrapper}>
          {formStatus === 'success' ? (
            <div className={styles.successMessage}>
              <h3>¡Mensaje enviado con éxito!</h3>
              <p>Un asesor se pondrá en contacto a la brevedad.</p>
              <Button variant="outline" onClick={() => setFormStatus('idle')}>Enviar otro mensaje</Button>
            </div>
          ) : (
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.formGroup}>
                <label htmlFor="name">Nombre completo</label>
                <input type="text" id="name" required placeholder="Ej: Juan Pérez" />
              </div>
              
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label htmlFor="phone">Teléfono</label>
                  <input type="tel" id="phone" required placeholder="+54 9 11..." />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="email">Email</label>
                  <input type="email" id="email" required placeholder="tu@email.com" />
                </div>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="interest">Motivo de consulta</label>
                <select id="interest" required>
                  <option value="" disabled selected>Selecciona una opción</option>
                  <option value="comprar">Quiero comprar propiedades</option>
                  <option value="vender">Quiero tasar o vender mi propiedad</option>
                  <option value="alquilar">Busco un alquiler</option>
                  <option value="otro">Otro motivo</option>
                </select>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="message">Mensaje</label>
                <textarea id="message" rows={4} required placeholder="Contanos más sobre lo que buscás..."></textarea>
              </div>

              <Button 
                type="submit" 
                variant="primary" 
                size="lg" 
                fullWidth 
                disabled={formStatus === 'submitting'}
              >
                {formStatus === 'submitting' ? 'Enviando...' : 'Enviar consulta'}
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
