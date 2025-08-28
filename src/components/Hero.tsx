import { ChevronDown, Download, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import portraitImage from '@/assets/vuyolwethu-portrait.jpg';
import { useState } from 'react';

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 md:pt-24">
      {/* Animated Background Blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="blob absolute top-20 left-20 w-64 h-64 animate-float" />
        <div className="blob absolute bottom-32 right-20 w-96 h-96 animate-float-delay" />
        {/* <div className="blob absolute top-1/2 left-1/2 w-80 h-80 animate-delay -translate-x-1/2 -translate-y-1/2" /> */}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Column - Text Content */}
            <div className="text-center lg:text-left space-y-6 lg:space-y-8 order-2 lg:order-1">
              <div className="space-y-3 lg:space-y-4 fade-in-up">
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
                  <span className="block">Vuyolwethu</span>
                  <span className="block gradient-text">Mabhuleka</span>
                </h1>
                
                <div className="text-base sm:text-lg md:text-xl text-muted-foreground space-y-1 lg:space-y-2 stagger-1">
                  <p className="font-medium">Junior Full Stack Developer | Systems Architect</p>
                  <p>Recruitment Technologist | Founder | Physicist</p>
                </div>
              </div>

              <div className="fade-in-up stagger-2">
                <blockquote className="text-lg sm:text-xl md:text-2xl font-light leading-relaxed text-foreground/90 italic px-2 lg:px-0">
                  "Building a legacy of empowerment, innovation, and transformation across Southern Africa."
                </blockquote>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 lg:gap-4 justify-center lg:justify-start fade-in-up stagger-3">
                <Button 
                  size="lg" 
                  className="btn-gradient text-white px-8 py-3 text-lg font-medium"
                  onClick={() => scrollToSection('projects')}
                >
                  View Projects
                </Button>
                
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-2 border-primary/30 hover:border-primary/50 px-8 py-3 text-lg"
                >
                  <a
                    href="https://reslink.io/reslink/vuyolwethu-mabhuleka-junior-software-developer"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Download className="mr-2 h-5 w-5" />
                    Download CV
                  </a>
                </Button>
              </div>

              <div className="flex justify-center lg:justify-start fade-in-up stagger-4">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-2 border-primary/30 hover:border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-3 text-lg font-medium transition-all duration-300 shadow-lg hover:shadow-primary/25"
                  onClick={() => scrollToSection('contact')}
                >
                  <Heart className="mr-2 h-5 w-5" />
                  Let's Connect
                </Button>
              </div>
            </div>

            {/* Right Column - Portrait */}
            <div className="flex justify-center lg:justify-end fade-in-up stagger-2 order-1 lg:order-2 mb-6 lg:mb-0">
              <div className="relative">
                <div className="glass-card p-2 rounded-3xl hover-lift">
                  <img
                    src={portraitImage}
                    alt="Vuyolwethu Mabhuleka"
                    className="w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 object-cover rounded-2xl"
                  />
                </div>
                
                {/* Floating Elements */}
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary rounded-full animate-pulse" />
                <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-secondary rounded-full animate-glow" />
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 fade-in-up stagger-4 hidden sm:block">
          <button
            onClick={() => scrollToSection('about')}
            className="flex flex-col items-center space-y-2 text-muted-foreground hover:text-primary transition-colors duration-300"
          >
            <span className="text-sm">Scroll to explore</span>
            <ChevronDown className="w-6 h-6 animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;