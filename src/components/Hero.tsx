import { ChevronDown, Download, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import portraitImage from '@/assets/vuyolwethu-portrait.jpg';

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background Blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="blob absolute top-20 left-20 w-64 h-64 animate-float" />
        <div className="blob absolute bottom-32 right-20 w-96 h-96 animate-float-delay" />
        <div className="blob absolute top-1/2 left-1/2 w-80 h-80 animate-glow -translate-x-1/2 -translate-y-1/2" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Text Content */}
            <div className="text-center lg:text-left space-y-8">
              <div className="space-y-4 fade-in-up">
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
                  <span className="block">Vuyolwethu</span>
                  <span className="block gradient-text">Mabhuleka</span>
                </h1>
                
                <div className="text-lg md:text-xl text-muted-foreground space-y-2 stagger-1">
                  <p className="font-medium">Founder | Systems Architect</p>
                  <p>Recruitment Technologist | Tutor</p>
                </div>
              </div>

              <div className="fade-in-up stagger-2">
                <blockquote className="text-xl md:text-2xl font-light leading-relaxed text-foreground/90 italic">
                  "Building a legacy of empowerment, innovation, and transformation across Africa."
                </blockquote>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start fade-in-up stagger-3">
                <Button 
                  size="lg" 
                  className="btn-gradient text-white px-8 py-3 text-lg font-medium"
                  onClick={() => scrollToSection('projects')}
                >
                  View Projects
                </Button>
                
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-border/50 hover:border-primary/50 px-8 py-3 text-lg"
                >
                  <Download className="mr-2 h-5 w-5" />
                  Download CV
                </Button>
              </div>

              <div className="flex justify-center lg:justify-start fade-in-up stagger-4">
                <Button
                  variant="ghost"
                  size="lg"
                  className="text-muted-foreground hover:text-primary"
                  onClick={() => scrollToSection('contact')}
                >
                  <Mail className="mr-2 h-5 w-5" />
                  Get in Touch
                </Button>
              </div>
            </div>

            {/* Right Column - Portrait */}
            <div className="flex justify-center lg:justify-end fade-in-up stagger-2">
              <div className="relative">
                <div className="glass-card p-2 rounded-3xl hover-lift">
                  <img
                    src={portraitImage}
                    alt="Vuyolwethu Mabhuleka"
                    className="w-80 h-80 md:w-96 md:h-96 object-cover rounded-2xl"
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
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 fade-in-up stagger-4">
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