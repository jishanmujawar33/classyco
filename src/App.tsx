/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Lookbook from './components/Lookbook';
import TeesCollection from './components/TeesCollection';
import StoreInfo from './components/StoreInfo';
import SocialSection from './components/SocialSection';
import WhatsAppFAB from './components/WhatsAppFAB';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Lookbook />
        <TeesCollection />
        <StoreInfo />
        <SocialSection />
      </main>
      <Footer />
      <WhatsAppFAB />
    </div>
  );
}

