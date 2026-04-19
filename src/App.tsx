/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar, Hero } from './components/Navigation';
import { About, ServicesAndBooking, SalonEtiquette, Portfolio } from './components/MainSections';
import { Testimonials, Contact, SocialFeed, Footer } from './components/FooterAndExtra';

export default function App() {
  return (
    <div className="bg-cream selection:bg-gold selection:text-ink">
      <Navbar />
      <main>
        <Hero />
        <About />
        <ServicesAndBooking />
        <Portfolio />
        <Testimonials />
        <SocialFeed />
        <SalonEtiquette />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
