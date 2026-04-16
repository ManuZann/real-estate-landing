import React from 'react';
import { X, BedDouble, Bath, Square, MapPin, CheckCircle2 } from 'lucide-react';
import type { Property } from '../../types';
import { formatCurrency } from '../../utils/format';
import { Button } from '../ui/Button';
import styles from './PropertyModal.module.css';

interface PropertyModalProps {
  property: Property | null;
  onClose: () => void;
}

export const PropertyModal: React.FC<PropertyModalProps> = ({ property, onClose }) => {
  if (!property) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeBtn} onClick={onClose} aria-label="Cerrar">
          <X size={24} />
        </button>

        <div className={styles.container}>
          <div className={styles.imageGallery}>
            <img 
              src={property.image} 
              alt={property.title} 
              className={styles.mainImage} 
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&q=80&w=1200';
              }}
            />
          </div>

          <div className={styles.details}>
            <div className={styles.header}>
              <span className={styles.badge}>{property.operationType}</span>
              <h2 className={styles.title}>{property.title}</h2>
              <p className={styles.location}>
                <MapPin size={18} /> {property.neighborhood}, {property.location}
              </p>
              <div className={styles.price}>
                {formatCurrency(property.price, property.currency)}
              </div>
            </div>

            <div className={styles.specs}>
              <div className={styles.spec}>
                <BedDouble size={20} />
                <span>{property.bedrooms} Dormitorios</span>
              </div>
              <div className={styles.spec}>
                <Bath size={20} />
                <span>{property.bathrooms} Baños</span>
              </div>
              <div className={styles.spec}>
                <Square size={20} />
                <span>{property.area} m² Totales</span>
              </div>
            </div>

            <div className={styles.description}>
              <h3>Descripción</h3>
              <p>{property.shortDescription}</p>
              <p>Esta propiedad cuenta con acabados de primera calidad, excelente iluminación natural y una ubicación privilegiada. Ideal para quienes buscan comodidad y exclusividad.</p>
            </div>

            <div className={styles.amenities}>
              <h3>Características</h3>
              <ul>
                <li><CheckCircle2 size={16} /> Seguridad 24hs</li>
                <li><CheckCircle2 size={16} /> Calefacción central</li>
                <li><CheckCircle2 size={16} /> Cochera incluida</li>
                <li><CheckCircle2 size={16} /> Excelente estado</li>
              </ul>
            </div>

            <div className={styles.actions}>
              <Button variant="primary" size="lg" fullWidth onClick={() => window.location.href='#contacto'}>
                Consultar ahora
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
