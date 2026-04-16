import { useState } from 'react';
import type { Property } from './types';
import { mockProperties } from './data/mock';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { FloatWhatsApp } from './components/layout/FloatWhatsApp';
import { PropertyModal } from './components/common/PropertyModal';
import { Hero } from './sections/Hero';
import { Featured } from './sections/Featured';
import { ValueProp } from './sections/ValueProp';
import { OwnerCTA } from './sections/OwnerCTA';
import { HowWeWork } from './sections/HowWeWork';
import { Testimonials } from './sections/Testimonials';
import { FAQ } from './sections/FAQ';
import { Contact } from './sections/Contact';

function App() {
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [properties, setProperties] = useState<Property[]>(mockProperties);

  const handleViewDetails = (property: Property) => {
    setSelectedProperty(property);
  };

  const handleCloseModal = () => {
    setSelectedProperty(null);
  };

  const handleSearch = (filters: { operation: string; type: string; location: string }) => {
    const filtered = mockProperties.filter(p => {
      const matchOp = p.operationType === filters.operation;
      const matchType = p.propertyType === filters.type;
      const matchLoc = filters.location === '' || 
        p.location.toLowerCase().includes(filters.location.toLowerCase()) ||
        p.neighborhood.toLowerCase().includes(filters.location.toLowerCase());
      
      return matchOp && matchType && matchLoc;
    });
    setProperties(filtered);
  };

  return (
    <>
      <Header />
      <main>
        <Hero onSearch={handleSearch} />
        <Featured 
          properties={properties} 
          onViewDetails={handleViewDetails} 
        />
        <ValueProp />
        <HowWeWork />
        <OwnerCTA />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatWhatsApp />
      <PropertyModal property={selectedProperty} onClose={handleCloseModal} />
    </>
  );
}

export default App;
