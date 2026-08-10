import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { BackToTop, ToastViewport } from '../components/Feedback';
import { CustomCursor, MouseGlow, RippleLayer } from '../components/CursorFX';

export default function MainLayout({ children }) {
  return (
    <div className="min-h-screen bg-base cineverse-cursor-host">
      <MouseGlow />
      <Navbar />
      <main className="relative z-[1]">{children}</main>
      <Footer />
      <BackToTop />
      <ToastViewport />
      <RippleLayer />
      <CustomCursor />
    </div>
  );
}
