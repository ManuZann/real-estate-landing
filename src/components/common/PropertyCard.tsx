import React from 'react';
import { BedDouble, Bath, Square, MapPin } from 'lucide-react';
import type { Property } from '../../types';
import { formatCurrency } from '../../utils/format';
import { Button } from '../ui/Button';
import styles from './PropertyCard.module.css';

interface PropertyCardProps {
  property: Property;
  onViewDetails: (property: Property) => void;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property, onViewDetails }) => {
  return (
    <article className={styles.card} onClick={() => onViewDetails(property)}>
      <div className={styles.imageWrapper}>
        <img 
          src={property.image} 
          alt={property.title} 
          loading="lazy" 
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&q=80&w=800';
          }}
        />
        <div className={styles.badges}>
          <span className={styles.badgeOperation}>
            {property.operationType === 'venta' ? 'En Venta' : 'Alquiler'}
          </span>
          <span className={styles.badgeType}>{property.propertyType}</span>
        </div>
      </div>
      
      <div className={styles.content}>
        <div className={styles.price}>
          {formatCurrency(property.price, property.currency)}
        </div>
        
        <h3 className={styles.title}>{property.title}</h3>
        
        <div className={styles.location}>
          <MapPin size={16} />
          {property.neighborhood}, {property.location}
        </div>
        
        <div className={styles.features}>
          {(property.bedrooms > 0) && (
            <div className={styles.feature}>
              <BedDouble size={18} />
              <span>{property.bedrooms} dor.</span>
            </div>
          )}
          {(property.bathrooms > 0) && (
            <div className={styles.feature}>
              <Bath size={18} />
              <span>{property.bathrooms} bñ.</span>
            </div>
          )}
          <div className={styles.feature}>
            <Square size={18} />
            <span>{property.area} m²</span>
          </div>
        </div>
        
        <p className={styles.description}>{property.shortDescription}</p>
        
        <div className={styles.actions}>
          <Button variant="outline" fullWidth onClick={(e) => {
            e.stopPropagation();
            onViewDetails(property);
          }}>
            Ver detalles
          </Button>
        </div>
      </div>
    </article>
  );
};
