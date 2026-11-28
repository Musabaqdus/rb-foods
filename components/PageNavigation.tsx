'use client';
import { useState } from 'react';
import Navbar from './Navbar';
import MobileDrawer from './MobileDrawer';
import TopProcurementBar from './TopProcurementBar';
export default function PageNavigation() {
  const [open, setOpen] = useState(false);
  return <><TopProcurementBar /><Navbar onOpenDrawer={() => setOpen(true)} /><MobileDrawer isOpen={open} onClose={() => setOpen(false)} /></>;
}
