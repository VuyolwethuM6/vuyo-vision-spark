import { Heart, ArrowUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-12 border-t border-border/20">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div className="space-y-4">
              <div className="text-2xl font-bold gradient-text">
                Vuyolwethu Mabhuleka
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Building a legacy of empowerment, innovation, and transformation 
                across Africa through technology and education.
              </p>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h3 className="font-semibold">Quick Links</h3>
              <div className="flex flex-col space-y-2">
                {['About', 'Projects', 'Experience', 'Vision', 'Contact'].map((link) => (
                  <button
                    key={link}
                    onClick={() => {
                      const element = document.getElementById(link.toLowerCase());
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className="text-muted-foreground hover:text-primary transition-colors text-left"
                  >
                    {link}
                  </button>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              <h3 className="font-semibold">Get in Touch</h3>
              <div className="space-y-2 text-muted-foreground">
                <p>vuyolwethu@vmhcapital.co.za</p>
                <p>Cape Town, South Africa</p>
                <p>Available for new projects</p>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-border/20">
            <div className="flex items-center space-x-2 text-muted-foreground text-sm mb-4 md:mb-0">
              <span>© {currentYear} VMH Capital. Made with</span>
              <Heart className="w-4 h-4 text-red-500 fill-current" />
              <span>in South Africa</span>
            </div>

            <Button
              variant="ghost"
              size="sm"
              onClick={scrollToTop}
              className="text-muted-foreground hover:text-primary"
            >
              <ArrowUp className="w-4 h-4 mr-2" />
              Back to top
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;