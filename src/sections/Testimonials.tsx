import React from 'react';
import { mockTestimonials } from '../data/mock';
import { Quote } from 'lucide-react';
import styles from './Testimonials.module.css';

export const Testimonials: React.FC = () => {
  return (
    <section className={styles.section}>
      <div className={`container ${styles.container}`}>
        <div className={styles.header}>
          <h2 className={styles.title}>Confían en nosotros</h2>
          <p className={styles.subtitle}>
            Historias reales de clientes que ya encontraron su lugar o concretaron una excelente inversión.
          </p>
        </div>

        <div className={styles.grid}>
          {mockTestimonials.map((testimonial) => (
            <div key={testimonial.id} className={styles.card}>
              <div className={styles.quoteIcon}>
                <Quote size={32} />
              </div>
              <p className={styles.content}>"{testimonial.content}"</p>
              <div className={styles.author}>
                <img src={testimonial.image} alt={testimonial.name} loading="lazy" className={styles.image} />
                <div>
                  <h4 className={styles.name}>{testimonial.name}</h4>
                  <span className={styles.role}>{testimonial.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
