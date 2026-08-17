
import React from 'react';
import Footer from './Footer';
import CTAWidget from './CTAWidget';

type LayoutProps = {
  children: React.ReactNode;
};

const Layout: React.FC<LayoutProps> = ({ children }) => (
  <div className="app-layout">
    <div className="main-content">{children}</div>
    <Footer />
    <CTAWidget />
  </div>
);

export default Layout;
