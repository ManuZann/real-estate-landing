import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { mockFaq } from '../data/mock';
import styles from './FAQ.module.css';

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className={styles.section}>
      <div className={`container ${styles.container}`}>
        <div className={styles.header}>
          <h2 className={styles.title}>Preguntas Frecuentes</h2>
          <p className={styles.subtitle}>
            Aclaramos tus dudas para que des el próximo paso con total seguridad.
          </p>
        </div>

        <div className={styles.accordion}>
          {mockFaq.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={faq.id} 
                className={`${styles.item} ${isOpen ? styles.open : ''}`}
              >
                <button 
                  className={styles.questionBtn} 
                  onClick={() => toggleFaq(index)}
                  aria-expanded={isOpen}
                >
                  <span className={styles.question}>{faq.question}</span>
                  {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>
                
                <div 
                  className={styles.answerWrapper}
                  aria-hidden={!isOpen}
                >
                  <div className={styles.answer}>
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
