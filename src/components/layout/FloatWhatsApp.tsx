import React from 'react';
import { MessageCircle } from 'lucide-react';
import styles from './FloatWhatsApp.module.css';

export const FloatWhatsApp: React.FC = () => {
  return (
    <a 
      href="https://wa.me/5491112345678" 
      target="_blank" 
      rel="noopener noreferrer" 
      className={styles.floatBtn}
      aria-label="Contactar por WhatsApp"
    >
      <MessageCircle size={32} />
    </a>
  );
};
