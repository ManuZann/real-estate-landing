import React from 'react';
import { ShieldCheck, TrendingUp, Clock, Users } from 'lucide-react';
import styles from './ValueProp.module.css';

const benefits = [
  {
    icon: <ShieldCheck size={32} />,
    title: 'Asesoramiento Seguro',
    description: 'Te acompañamos en todo el proceso legal y comercial para que inviertas con total tranquilidad.'
  },
  {
    icon: <TrendingUp size={32} />,
    title: 'Tasaciones Precisas',
    description: 'Conocemos el mercado. Valuamos tu propiedad al precio justo para vender en el menor tiempo.'
  },
  {
    icon: <Clock size={32} />,
    title: 'Gestión Ágil',
    description: 'Optimizamos trámites y tiempos gracias a nuestro equipo con más de 15 años de experiencia.'
  },
  {
    icon: <Users size={32} />,
    title: 'Atención Personalizada',
    description: 'Un asesor asignado exclusivamente a tus necesidades de búsqueda o venta de principio a fin.'
  }
];

export const ValueProp: React.FC = () => {
  return (
    <section id="servicios" className={styles.section}>
      <div className={`container ${styles.container}`}>
        <div className={styles.header}>
          <h2 className={styles.title}>¿Por qué elegir Altura?</h2>
          <p className={styles.subtitle}>
            Nuestro compromiso es simplificar tu experiencia inmobiliaria con profesionalismo y resultados demostrables.
          </p>
        </div>
        
        <div className={styles.grid}>
          {benefits.map((benefit, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.iconWrapper}>{benefit.icon}</div>
              <h3 className={styles.cardTitle}>{benefit.title}</h3>
              <p className={styles.cardDescription}>{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
