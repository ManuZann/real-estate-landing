import React from 'react';
import { PropertyCard } from '../components/common/PropertyCard';
import { mockProperties } from '../data/mock';
import type { Property } from '../types';
import { Button } from '../components/ui/Button';
import styles from './Featured.module.css';

interface FeaturedProps {
  properties: Property[];
  onViewDetails: (property: Property) => void;
}

export const Featured: React.FC<FeaturedProps> = ({ properties, onViewDetails }) => {
  return (
    <section id="propiedades" className={styles.section}>
      <div className={`container ${styles.container}`}>
        <div className={styles.header}>
          <div>
            <h2 className={styles.title}>
              {properties.length === mockProperties.filter(p => p.featured).length ? 'Propiedades Destacadas' : 'Resultados de Búsqueda'}
            </h2>
            <p className={styles.subtitle}>
              {properties.length > 0 
                ? 'Seleccionamos las mejores opciones del mercado para ofrecerte calidad y diseño.'
                : 'No encontramos propiedades que coincidan con tu búsqueda. Intentá con otros filtros.'}
            </p>
          </div>
          <a href="#" className={styles.viewAll}>Ver todas las propiedades &rarr;</a>
        </div>

        {properties.length > 0 ? (
          <div className={styles.grid}>
            {properties.map(property => (
              <PropertyCard 
                key={property.id} 
                property={property} 
                onViewDetails={onViewDetails}
              />
            ))}
          </div>
        ) : (
          <div className={styles.noResults}>
            <p>No se encontraron resultados para los filtros seleccionados.</p>
            <Button variant="outline" onClick={() => window.location.reload()}>Limpiar filtros</Button>
          </div>
        )}
      </div>
    </section>
  );
};
