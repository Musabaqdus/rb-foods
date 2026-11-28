'use client';
import BuyerTopics from '../../components/BuyerTopics';


import React, { useState } from 'react';
import TopProcurementBar from '../../components/TopProcurementBar';
import Navbar from '../../components/Navbar';
import MobileDrawer from '../../components/MobileDrawer';
import BertuzziTech from '../../components/BertuzziTech';
import Footer from '../../components/Footer';
import WhatsAppFloating from '../../components/WhatsAppFloating';
import Link from 'next/link';

export default function FacilityPage() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  return (
    <>
      <TopProcurementBar />
      <Navbar onOpenDrawer={() => setIsDrawerOpen(true)} />
      <MobileDrawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />

      <main style={{ paddingTop: '1rem' }}>
      <BuyerTopics topic="facility" intro />
        <div className="container" style={{ paddingTop: '1.5rem', paddingBottom: '0.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--color-charcoal-600)' }}>
            <Link href="/" style={{ color: 'var(--color-gold-700)', fontWeight: 600 }}>Home</Link>
            <span>&bull;</span>
            <span style={{ color: 'var(--color-primary-900)', fontWeight: 700 }}>Processing Facility &amp; BERTUZZI Italian Line</span>
          </div>
        </div>

        <BertuzziTech />
        <section className="container" style={{ paddingTop: '3rem', paddingBottom: '4rem' }} aria-labelledby="facility-gallery-title">
          <h2 id="facility-gallery-title">A closer look at R&amp;B Foods</h2>
          <p style={{ marginTop: '1rem', marginBottom: '2rem' }}>Explore the entrance, grounds and administration building at our Shorkot facility.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '1.5rem' }}>
            {[
              ['5104', 'R&B Foods administration building and forecourt'],
              ['5106', 'A closer view of the R&B Foods administration block'],
              ['5118', 'Panoramic view of the facility entrance'],
              ['5115', 'R&B Foods entrance gates and approach'],
            ].map(([id, caption]) => (
              <figure key={id} style={{ margin: 0 }}>
                <img src={`/images/facility-${id}.webp`} alt={caption} loading="lazy" width={1800} height={1200} style={{ width: '100%', height: 'auto', aspectRatio: '3 / 2', objectFit: 'contain', background: 'var(--color-primary-950)', borderRadius: '12px' }} />
                <figcaption style={{ paddingTop: '0.75rem', fontSize: '0.9rem' }}>{caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      <BuyerTopics topic="facility" />
      </main>

      <Footer />
      <WhatsAppFloating />
    </>
  );
}
