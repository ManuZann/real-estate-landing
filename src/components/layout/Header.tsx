import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '../ui/Button';
import styles from './Header.module.css';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setMobileMenuOpen(!mobileMenuOpen);

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.container}`}>
        <div className={styles.logo}>
          <a href="#">Altura <span>Real Estate</span></a>
        </div>

        <nav className={`${styles.nav} ${mobileMenuOpen ? styles.navOpen : ''}`}>
          <ul className={styles.navList}>
            <li><a href="#propiedades" onClick={() => setMobileMenuOpen(false)}>Propiedades</a></li>
            <li><a href="#servicios" onClick={() => setMobileMenuOpen(false)}>Servicios</a></li>
            <li><a href="#propietarios" onClick={() => setMobileMenuOpen(false)}>Tasaciones</a></li>
            <li><a href="#contacto" onClick={() => setMobileMenuOpen(false)}>Contacto</a></li>
          </ul>
          
          <div className={styles.navActions}>
            <a href="#propietarios" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="primary">Tasá tu propiedad</Button>
            </a>
          </div>
        </nav>

        <button 
          className={styles.mobileToggle} 
          onClick={toggleMenu}
          aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
};
