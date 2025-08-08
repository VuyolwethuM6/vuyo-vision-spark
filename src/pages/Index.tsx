import { useEffect, useState } from 'react';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import Experience from '@/components/Experience';
import Vision from '@/components/Vision';
import Blog from '@/components/Blog';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Loader from '@/components/Loader';

const Index = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Always start the loading timer first so content appears even if animations fail
    const loadingTimer = window.setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    try {
      // Initialize scroll animations (feature-detected)
      const elements = document.querySelectorAll('.fade-in-up');

      if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add('animate');
              }
            });
          },
          { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
        );

        elements.forEach((el) => observer.observe(el));

        return () => {
          observer.disconnect();
          clearTimeout(loadingTimer);
        };
      }
    } catch (err) {
      // Fail silently: animations are optional
      console.warn('Scroll animations init failed:', err);
    }

    // Cleanup when IntersectionObserver isn't supported
    return () => {
      clearTimeout(loadingTimer);
    };
  }, []);

  // After loader completes, initialize scroll animations so hidden sections become visible
  useEffect(() => {
    if (isLoading) return;
    const elements = document.querySelectorAll('.fade-in-up');

    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('animate'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [isLoading]);

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Vision />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
