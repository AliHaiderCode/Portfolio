import React from 'react';
import ReactDOM from 'react-dom/client';
import './global.css';
import Header from './components/header/header';
import Banner from './components/banner/banner';
import About from './components/about/about';
import Services from './components/services/services';
import Skills from './components/skills/skills';
import Portfolio from './components/hadWorkedWith/Portfolio';
import Process from './components/process/process';
import Booking from './components/booking/booking';
import Testimonials from './components/testimonials/testimonials';
import Faq from './components/faq/faq';
import Cta from './components/cta/cta';
import Contact from './components/contact/contact';
import Footer from './components/footer/footer';
import reportWebVitals from './reportWebVitals';
import { Analytics } from '@vercel/analytics/react';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Analytics />
    <div id="top" aria-hidden="true" className="absolute top-0 left-0 w-px h-6" />
    <Header />
    <main>
      <Banner />
      <About />
      <Services />
      <Skills />
      <Portfolio />
      <Process />
      <Booking />
      <Testimonials />
      <Faq />
      <Cta />
      <Contact />
    </main>
    <Footer />
  </React.StrictMode>
);

reportWebVitals();
