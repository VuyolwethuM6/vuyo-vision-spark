import { useState, useEffect } from 'react';
import { Menu, X, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import logo from '@/assets/vm-logo.png';

const Logo = () => (
  <img
    src={logo}
    alt="VM Logo"
    className="h-16 w-16 object-contain"
  />
);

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

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }
    return () => document.body.classList.remove('overflow-hidden');
  }, [isOpen]);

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
      <div className="container mx-auto ">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Logo />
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
          <span
            onClick={() => setIsOpen(!isOpen)}
            role="button"
            tabIndex={0}
            aria-label="Toggle menu"
            style={{ cursor: 'pointer' }}
            className="md:hidden"
          >
            {isOpen ? <X size={40} /> : <Menu size={40} />}
          </span>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`fixed inset-0 z-50  md:hidden transition-all duration-300 ${
            isOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0 bg-background'
          }`}
        >
          {/* Backdrop */}
          <div
            className={`absolute inset-0 bg-black/60 backdrop-blur-md transition-opacity duration-300 ${
              isOpen ? 'opacity-100' : 'opacity-0'
            }`}
            onClick={() => setIsOpen(false)}
          />
          {/* Animated Menu Panel */}
          <div
            className={`absolute right-0 top-0 h-full w-full bg-background shadow-xl flex flex-col transition-transform duration-300 ease-in-out z-50 ${
              isOpen ? 'translate-x-0' : 'translate-x-full'
            }`}
          >
            {/* Header with close button */}
            <div className="flex justify-between items-center p-6 border-b border-border/20 bg-background">
              <Logo />
              <span
                onClick={() => setIsOpen(false)}
                role="button"
                tabIndex={0}
                aria-label="Close menu"
                className="lg:hidden flex items-center justify-center w-12 h-12 cursor-pointer"
                onKeyDown={e => {
                  if (e.key === 'Enter' || e.key === ' ') setIsOpen(false);
                }}
              >
                <X size={40} />
              </span>
            </div>
            {/* Navigation Items */}
            <div className="flex-1 flex flex-col justify-center px-6 top-4 bg-background min-h-screen" style={{ minHeight: '90vh' }}>
              <div className="flex flex-col gap-5">
                {navItems.slice(0, -1).map((item, index) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`w-full text-left py-4 px-4 text-base font-medium transition-all duration-300 rounded-xl ${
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
                  className="w-full border-2 border-primary/30 hover:border-primary text-primary hover:bg-primary hover:text-primary-foreground py-4 px-4 text-base font-medium transition-all duration-300 shadow-lg hover:shadow-primary/25 mt-8"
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
      </div>
    </nav>
  );
};

export default Navigation;