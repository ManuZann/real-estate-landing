import React from 'react';
import { Search, Headset, Calendar, Key } from 'lucide-react';
import styles from './HowWeWork.module.css';

const steps = [
  {
    icon: <Search size={32} />,
    title: 'Definí tu búsqueda',
    description: 'Contanos qué estás buscando o qué propiedad querés vender. Analizamos tus necesidades.'
  },
  {
    icon: <Headset size={32} />,
    title: 'Asesoramiento',
    description: 'Te proponemos las mejores opciones o realizamos una valuación profesional de tu inmueble.'
  },
  {
    icon: <Calendar size={32} />,
    title: 'Coordinación',
    description: 'Organizamos visitas a las propiedades o coordinamos la publicación estratégica de tu dueño.'
  },
  {
    icon: <Key size={32} />,
    title: 'Cierre Exitoso',
    description: 'Te acompañamos en toda la negociación y firma hasta que tengas las llaves en mano.'
  }
];

export const HowWeWork: React.FC = () => {
  return (
    <section className={styles.section}>
      <div className={`container ${styles.container}`}>
        <div className={styles.header}>
          <h2 className={styles.title}>Cómo Trabajamos</h2>
          <p className={styles.subtitle}>
            Un proceso simple y transparente pensado para tu tranquilidad en cada etapa.
          </p>
        </div>

        <div className={styles.steps}>
          {steps.map((step, index) => (
            <div key={index} className={styles.step}>
              <div className={styles.iconWrapper}>
                {step.icon}
                <span className={styles.number}>{index + 1}</span>
              </div>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepDescription}>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
