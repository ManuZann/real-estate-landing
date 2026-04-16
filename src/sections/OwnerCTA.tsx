import React from 'react';
import { Button } from '../components/ui/Button';
import styles from './OwnerCTA.module.css';

export const OwnerCTA: React.FC = () => {
  return (
    <section id="propietarios" className={styles.section}>
      <div className={`container ${styles.container}`}>
        <div className={styles.content}>
          <h2 className={styles.title}>¿Querés vender o alquilar tu propiedad?</h2>
          <p className={styles.description}>
            Accedé a una tasación profesional sin cargo. En Altura Real Estate maximizamos el valor de tu inmueble y aceleramos el proceso de cierre conectando tu propiedad con nuestra cartera exclusiva de clientes.
          </p>
          <div className={styles.actions}>
            <a href="#contacto">
              <Button variant="secondary" size="lg">Quiero tasar mi propiedad</Button>
            </a>
            <Button variant="outline" size="lg" className={styles.btnGhost}>Conocer metodología</Button>
          </div>
        </div>
        <div className={styles.imageWrapper}>
          <img 
            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800" 
            alt="Tasación de propiedades premium" 
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};
