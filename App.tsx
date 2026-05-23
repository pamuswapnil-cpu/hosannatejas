/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { LanguageProvider } from "./context/LanguageContext";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Guidance from "./components/Guidance";
import SuccessStories from "./components/SuccessStories";
import Services from "./components/Services";
import GallerySection from "./components/GallerySection";
import YouTubeIntegration from "./components/YouTubeIntegration";
import BlogSection from "./components/BlogSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import { MessageCircle, Phone, X, AlertCircle, Sparkles } from "lucide-react";

export default function App() {
  const [showFloatWidget, setShowFloatWidget] = useState(false);
  const [currentScrollPercent, setCurrentScrollPercent] = useState(0);

  // Scroll tracker for interactive progress indicator
  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollTop = window.scrollY;
      
      const percent = (scrollTop / (documentHeight - windowHeight)) * 100;
      setCurrentScrollPercent(Math.min(100, Math.max(0, percent)));

      // Auto-expand float helpdesk widget after scrolling 300px
      if (scrollTop > 300) {
        setShowFloatWidget(true);
      } else {
        setShowFloatWidget(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors duration-300 antialiased font-sans flex flex-col selection:bg-pom-ruby/35 selection:text-white">
        
        {/* Dynamic Scroll Progress Bar at the absolute top */}
        <div
          className="fixed top-0 left-0 h-1 bg-gradient-to-r from-agri-leaf via-orange-400 to-pom-bright z-[9999] transition-all duration-100"
          style={{ width: `${currentScrollPercent}%` }}
        />

        {/* Core Header Navigation */}
        <Header />

        {/* Page Sections */}
        <main className="flex-grow">
          <Hero />
          <About />
          <Guidance />
          <Services />
          <SuccessStories />
          <GallerySection />
          <YouTubeIntegration />
          <BlogSection />
          <ContactSection />
        </main>

        {/* Global Footer */}
        <Footer />

        {/* 💬 Creative Floating Farmer Helpdesk Widget (WhatsApp + Call) */}
        {showFloatWidget && (
          <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 animate-fade-in-up">
            
            {/* Quick Greeting Bubble */}
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800 p-3.5 rounded-2xl shadow-xl max-w-xs text-left text-xs space-y-1.5 backdrop-blur-md relative overflow-hidden pomegranate-glow">
              <div className="absolute top-0 right-0 w-12 h-12 bg-agri-leaf/10 rounded-full blur-sm" />
              <div className="flex items-center gap-1.5 font-bold text-zinc-800 dark:text-white">
                <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
                <span>Tejas Agri Helpdesk / సహాయం</span>
              </div>
              <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed font-sans font-medium">
                Need immediate spot diagnostics for Blight or Wilt? Send photos!
              </p>
              <div className="flex gap-2 pt-1 font-bold">
                <a
                  href="https://wa.me/918919642289?text=Hello Tejas Agri Traders, I need immediate spot diagnostics help."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg px-2.5 py-1.5 flex items-center gap-1 transition-all"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-white" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href="tel:+918919642289"
                  className="bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-750 text-zinc-800 dark:text-white rounded-lg px-2.5 py-1.5 flex items-center gap-1 border dark:border-zinc-700 transition-all"
                >
                  <Phone className="w-3.5 h-3.5 text-agri-green" />
                  <span>Call</span>
                </a>
              </div>
            </div>

            {/* Direct floating pulsing green icon that links to Main WhatsApp directly */}
            <a
              href="https://wa.me/918919642289?text=Hello Hosanna Tejas Agri Traders, I require expert assistance regarding high-yield pomegranate cultivation."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-tr from-emerald-500 to-agri-leaf text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-transform duration-200 animate-bounce relative group"
              title="Speak with an Expert"
            >
              <MessageCircle className="w-6 h-6 fill-white" />
              <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-black text-white text-[10px] uppercase font-black tracking-widest px-2.5 py-1 rounded shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                WhatsApp Chat
              </span>
            </a>

          </div>
        )}

      </div>
    </LanguageProvider>
  );
}
