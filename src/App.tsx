/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Experience } from './components/Experience';
import { Services } from './components/Services';
import { Gallery } from './components/Gallery';
import { VirtualTour } from './components/VirtualTour';
import { Testimonials } from './components/Testimonials';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Location } from './components/Location';
import { Appointment } from './components/Appointment';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="bg-cream text-espresso min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Experience />
        <Services />
        <Gallery />
        <VirtualTour />
        <Testimonials />
        <WhyChooseUs />
        <Location />
        <Appointment />
      </main>
      <Footer />
    </div>
  );
}
