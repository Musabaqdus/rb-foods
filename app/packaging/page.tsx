'use client';
import BuyerTopics from '../../components/BuyerTopics';


import React, { useState } from 'react';
import TopProcurementBar from '../../components/TopProcurementBar';
import Navbar from '../../components/Navbar';
import MobileDrawer from '../../components/MobileDrawer';
import PackagingLogistics from '../../components/PackagingLogistics';
import Footer from '../../components/Footer';
import WhatsAppFloating from '../../components/WhatsAppFloating';
import Link from 'next/link';

export default function PackagingPage() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  return (
    <>
      <TopProcurementBar />
      <Navbar onOpenDrawer={() => setIsDrawerOpen(true)} />
      <MobileDrawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />

      <main style={{ paddingTop: '1rem' }}>
      <BuyerTopics topic="packaging" intro />
        <div className="container" style={{ paddingTop: '1.5rem', paddingBottom: '0.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--color-charcoal-600)' }}>
            <Link href="/" style={{ color: 'var(--color-gold-700)', fontWeight: 600 }}>Home</Link>
            <span>&bull;</span>
            <span style={{ color: 'var(--color-primary-900)', fontWeight: 700 }}>Export Packaging &amp; Global Logistics</span>
          </div>
        </div>

        <PackagingLogistics />
      <BuyerTopics topic="packaging" />
      </main>

      <Footer />
      <WhatsAppFloating />
    </>
  );
}
