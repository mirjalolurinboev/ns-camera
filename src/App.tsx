import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BrandStrip } from './components/BrandStrip';
import { PainBento } from './components/PainBento';
import { OfferConfigurator, type SelectionSummary } from './components/OfferConfigurator';
import { EnterpriseCompliance } from './components/EnterpriseCompliance';
import { InstallerPartner } from './components/InstallerPartner';
import { FaqAccordion } from './components/FaqAccordion';
import { LeadForm } from './components/LeadForm';
import { Footer } from './components/Footer';

export function App() {
  const [selectedSummary, setSelectedSummary] = useState<SelectionSummary | null>(null);
  const [partnerPreset, setPartnerPreset] = useState(false);

  return (
    <div className="min-h-screen bg-[#f8fafb] text-[#0f172a] dark:bg-[#0c1317] dark:text-[#f1f5f9]">
      <Navbar />
      <main>
        <Hero />
        <BrandStrip />
        <PainBento />
        <OfferConfigurator
          onSelectOffer={(summary) => {
            setPartnerPreset(false);
            setSelectedSummary(summary);
          }}
        />
        <EnterpriseCompliance />
        <InstallerPartner onPartnerClick={() => setPartnerPreset(true)} />
        <FaqAccordion />
        <LeadForm selectedSummary={selectedSummary} partnerPreset={partnerPreset} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
