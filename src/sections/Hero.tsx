import React, { useState, useRef, useEffect } from 'react';
import { Search, ChevronDown } from 'lucide-react';
import styles from './Hero.module.css';

interface HeroProps {
  onSearch: (filters: { operation: string; type: string; location: string }) => void;
}

interface CustomDropdownProps {
  label: string;
  value: string;
  options: { label: string; value: string }[];
  onChange: (value: string) => void;
}

const CustomDropdown: React.FC<CustomDropdownProps> = ({ label, value, options, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const selectedLabel = options.find(o => o.value === value)?.label || value;

  return (
    <div className={styles.fieldGroup} ref={dropdownRef}>
      <label>{label}</label>
      <div className={styles.dropdownTrigger} onClick={() => setIsOpen(!isOpen)}>
        <span className={styles.selectedValue}>{selectedLabel}</span>
        <ChevronDown size={14} className={`${styles.selectIcon} ${isOpen ? styles.rotate : ''}`} />
      </div>
      
      {isOpen && (
        <ul className={styles.dropdownMenu}>
          {options.map(option => (
            <li 
              key={option.value} 
              className={`${styles.dropdownItem} ${value === option.value ? styles.activeItem : ''}`}
              onClick={() => {
                onChange(option.value);
                setIsOpen(false);
              }}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export const Hero: React.FC<HeroProps> = ({ onSearch }) => {
  const [filters, setFilters] = React.useState({
    operation: 'venta',
    type: 'departamento',
    location: ''
  });

  const handleSearch = () => {
    onSearch(filters);
    const element = document.getElementById('propiedades');
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const operationOptions = [
    { label: 'Comprar', value: 'venta' },
    { label: 'Alquilar', value: 'alquiler' }
  ];

  const typeOptions = [
    { label: 'Departamento', value: 'departamento' },
    { label: 'Casa', value: 'casa' },
    { label: 'Oficina', value: 'oficina' },
    { label: 'Lote', value: 'lote' }
  ];

  return (
    <section className={styles.hero}>
      <div className={styles.backgroundImage}></div>
      <div className={styles.overlay}></div>

      <div className={`${styles.content} container`}>
        <div className={styles.heroText}>
          <h1 className={styles.title}>
            Tu futuro hogar <span>en las mejores manos</span>
          </h1>
          <p className={styles.subtitle}>
            Propiedades exclusivas seleccionadas bajo estándares de excelencia. Descubrí una nueva forma de invertir.
          </p>
        </div>

        <div className={styles.searchContainer}>
          <div className={styles.searchBar}>
            <div className={styles.searchFields}>
              <CustomDropdown 
                label="Operación" 
                value={filters.operation} 
                options={operationOptions}
                onChange={(val) => setFilters({ ...filters, operation: val })}
              />
              
              <div className={styles.divider}></div>
              
              <CustomDropdown 
                label="Tipo" 
                value={filters.type} 
                options={typeOptions}
                onChange={(val) => setFilters({ ...filters, type: val })}
              />

              <div className={styles.divider}></div>

              <div className={styles.fieldGroup}>
                <label htmlFor="location">Ubicación</label>
                <input 
                  type="text" 
                  id="location"
                  placeholder="Provincia, Barrio..."
                  className={styles.input}
                  value={filters.location}
                  onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                />
              </div>
            </div>
            
            <button className={styles.searchBtn} onClick={handleSearch}>
              <Search size={20} />
              <span className={styles.btnText}>Buscar ahora</span>
            </button>
          </div>
        </div>

        <div className={styles.quickLinks}>
          <span>¿Buscás vender?</span>
          <a href="#propietarios">Tasá tu propiedad hoy</a>
        </div>
      </div>
    </section>
  );
};
