import { useEffect, useState } from 'react';
import { CollectiveSection } from './components/CollectiveSection';
import { HarvestSection } from './components/HarvestSection';
import { HeroSection } from './components/HeroSection';
import { LeadershipInquirySection } from './components/LeadershipInquirySection';
import { ProduceDetailModal } from './components/ProduceDetailModal';
import { ProvenanceStrip } from './components/ProvenanceStrip';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import type { InquiryRecord, ProduceItem } from './data/fpoData';

const STORAGE_KEY = 'jsmk_fpo_inquiries';
const SECTION_IDS = ['collective', 'harvest', 'leadership', 'inquiry'] as const;

function loadStoredInquiries(): InquiryRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('');
  const [selectedProduceModal, setSelectedProduceModal] = useState<ProduceItem | null>(null);
  const [selectedCommodity, setSelectedCommodity] = useState<ProduceItem['id']>('wheat');
  const [prefilledQuantity, setPrefilledQuantity] = useState<string>('');
  const [inquiries, setInquiries] = useState<InquiryRecord[]>(() => loadStoredInquiries());

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;
      let current = '';

      for (const id of SECTION_IDS) {
        const element = document.getElementById(id);
        if (element && element.offsetTop <= scrollPosition) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleRequestQuoteForItem = (item: ProduceItem) => {
    setSelectedCommodity(item.id);
    setPrefilledQuantity(String(item.minOrderMt));
    setSelectedProduceModal(null);

    const inquirySection = document.getElementById('inquiry');
    if (inquirySection) {
      inquirySection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubmitInquiry = (record: InquiryRecord) => {
    setInquiries((prev) => {
      const next = [record, ...prev].slice(0, 10);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors cleanly
      }
      return next;
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <SiteHeader activeSection={activeSection} />

      <main id="top" className="flex-1">
        <HeroSection />
        <ProvenanceStrip />
        <CollectiveSection />
        <HarvestSection onSelectProduce={setSelectedProduceModal} />
        <LeadershipInquirySection
          selectedCommodity={selectedCommodity}
          prefilledQuantity={prefilledQuantity}
          onCommodityChange={setSelectedCommodity}
          inquiries={inquiries}
          onSubmitInquiry={handleSubmitInquiry}
        />
      </main>

      <SiteFooter />

      <ProduceDetailModal
        item={selectedProduceModal}
        onClose={() => setSelectedProduceModal(null)}
        onRequestQuoteForItem={handleRequestQuoteForItem}
      />
    </div>
  );
}
