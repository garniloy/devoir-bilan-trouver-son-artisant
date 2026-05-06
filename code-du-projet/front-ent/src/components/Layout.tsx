// ─── Composant : gabarit général (Layout) ────────────────────────────────────
import React from 'react';
import Header from './Header';
import Footer from './Footer';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => (
  <div className="site-layout d-flex flex-column min-vh-100">
    <Header />
    <main id="main-content" className="flex-grow-1" tabIndex={-1}>
      {children}
    </main>
    <Footer />
  </div>
);

export default Layout;