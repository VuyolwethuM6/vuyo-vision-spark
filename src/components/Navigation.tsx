import { useState, useEffect } from 'react';
import { Menu, X, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'vision', label: 'Vision' },
    { id: 'contact', label: 'Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-nav">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="text-2xl font-bold gradient-text">
            VM
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.slice(0, -1).map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`relative px-3 py-2 text-sm font-medium transition-all duration-300 ${
                  activeSection === item.id
                    ? 'text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-primary to-secondary rounded-full" />
                )}
              </button>
            ))}
            
            {/* Special Contact Button */}
            <Button
              variant="outline"
              size="sm"
              className="border-2 border-primary/30 hover:border-primary text-primary hover:bg-primary hover:text-primary-foreground px-4 py-2 text-sm font-medium transition-all duration-300 shadow-lg hover:shadow-primary/25"
              onClick={() => scrollToSection('contact')}
            >
              <Heart className="mr-1.5 h-4 w-4" />
              Let's Connect
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </Button>
        </div>

        {/* Mobile Navigation - Full Screen Overlay */}
        {isOpen && (
          <div className="fixed inset-0 z-40 md:hidden">
            <div className="absolute inset-0 bg-background" onClick={() => setIsOpen(false)} />
            <div className="relative z-50 flex flex-col h-full bg-background">
              {/* Header with close button */}
              <div className="flex justify-between items-center p-6 border-b border-border/20">
                <div className="text-xl font-bold gradient-text">VM</div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsOpen(false)}
                  className="h-8 w-8 p-0"
                >
                  <X size={20} />
                </Button>
              </div>
              
              {/* Navigation Items */}
              <div className="flex-1 flex flex-col justify-center px-6">
                <div className="space-y-4">
                  {navItems.slice(0, -1).map((item, index) => (
                    <button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      className={`w-full text-left py-3 px-4 text-base font-medium transition-all duration-300 rounded-xl bg-background ${
                        activeSection === item.id
                          ? 'text-primary border border-primary/20'
                          : 'text-muted-foreground hover:text-foreground hover:border hover:border-border/20'
                      }`}
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      {item.label}
                    </button>
                  ))}
                  
                  {/* Special Contact Button for Mobile */}
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full border-2 border-primary/30 hover:border-primary text-primary hover:bg-primary hover:text-primary-foreground py-3 px-4 text-base font-medium transition-all duration-300 shadow-lg hover:shadow-primary/25 mt-6"
                    onClick={() => scrollToSection('contact')}
                    style={{ animationDelay: `${(navItems.length - 1) * 50}ms` }}
                  >
                    <Heart className="mr-2 h-5 w-5" />
                    Let's Connect
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;