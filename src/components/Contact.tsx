import { useState } from 'react';
import { Mail, Phone, MapPin, Calendar, Linkedin, Github, Send, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "vuyolwethu@vmhcapital.co.za",
      href: "mailto:vuyolwethu@vmhcapital.co.za"
    },
    {
      icon: Phone,
      label: "WhatsApp",
      value: "+27 (0) 123 456 789",
      href: "https://wa.me/27123456789"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Cape Town, South Africa",
      href: null
    },
    {
      icon: Calendar,
      label: "Schedule a Call",
      value: "Book on Calendly",
      href: "https://calendly.com/vuyolwethu"
    }
  ];

  const socialLinks = [
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "https://linkedin.com/in/vuyolwethu-mabhuleka"
    },
    {
      icon: Github,
      label: "GitHub",
      href: "https://github.com/vuyolwethu"
    }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      // First show warning about backend
      toast({
        variant: "destructive",
        title: "Backend functionality not yet implemented",
        description: "The form submission feature is currently in development. Please contact me directly via email or WhatsApp for now.",
      });
      
      // Then show success message after a delay
      setTimeout(() => {
        toast({
          title: "Message received locally!",
          description: "Your form data has been captured. I'll implement the backend soon. For now, please reach out via the contact methods above.",
          className: "border-green-500/50 bg-green-500/10 text-green-700 dark:text-green-400"
        });
        
        setFormData({ name: '', email: '', subject: '', message: '' });
      }, 2000);
      
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 fade-in-up">
            <div className="inline-flex items-center space-x-2 glass-card px-4 py-2 rounded-full mb-6">
              <div className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
              <span className="text-sm font-medium text-muted-foreground">Get In Touch</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Let's Build Something <span className="gradient-text">Amazing</span>
            </h2>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Ready to discuss your next project, explore collaboration opportunities, 
              or just have a conversation about technology and innovation? I'd love to hear from you.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8 fade-in-up stagger-1">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold mb-6">
                  Contact Information
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Feel free to reach out through any of these channels. I'm always 
                  excited to connect with fellow innovators and explore new opportunities.
                </p>
              </div>

              {/* Contact Methods */}
              <div className="space-y-4">
                {contactInfo.map((contact, index) => (
                  <div 
                    key={contact.label}
                    className="glass-card p-4 rounded-xl hover-lift"
                  >
                    {contact.href ? (
                      <a 
                        href={contact.href}
                        target={contact.href.startsWith('http') ? '_blank' : undefined}
                        rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="flex items-center space-x-4 group"
                      >
                        <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                          <contact.icon className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground">{contact.label}</div>
                          <div className="font-medium group-hover:text-primary transition-colors">
                            {contact.value}
                          </div>
                        </div>
                      </a>
                    ) : (
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                          <contact.icon className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground">{contact.label}</div>
                          <div className="font-medium">{contact.value}</div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Social Links */}
              <div className="space-y-4">
                <h4 className="text-lg font-semibold">Connect on Social</h4>
                <div className="flex space-x-4">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass-card p-3 rounded-xl hover-lift group"
                    >
                      <social.icon className="w-6 h-6 group-hover:text-primary transition-colors" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Availability */}
              <div className="glass-card p-6 rounded-2xl">
                <h4 className="font-semibold mb-3 flex items-center">
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-3 animate-pulse" />
                  Currently Available
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  I'm actively taking on new projects and collaborations. 
                  Expected response time is within 24 hours for all inquiries.
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="fade-in-up stagger-2">
              <div className="glass-card p-6 md:p-8 rounded-2xl">
                <h3 className="text-2xl font-bold mb-6">Send a Message</h3>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium mb-2">
                        Full Name
                      </label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        className="bg-muted/50 border-border/50 focus:border-primary"
                        placeholder="Your full name"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-2">
                        Email Address
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        className="bg-muted/50 border-border/50 focus:border-primary"
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium mb-2">
                      Subject
                    </label>
                    <Input
                      id="subject"
                      name="subject"
                      type="text"
                      required
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="bg-muted/50 border-border/50 focus:border-primary"
                      placeholder="What would you like to discuss?"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                      Message
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={handleInputChange}
                      className="bg-muted/50 border-border/50 focus:border-primary resize-none"
                      placeholder="Tell me about your project, ideas, or how we can collaborate..."
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full btn-gradient text-white"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>

                <div className="mt-6 pt-6 border-t border-border/20">
                  <p className="text-xs text-muted-foreground text-center">
                    By sending this message, you agree to be contacted regarding your inquiry. 
                    Your information will be kept confidential and not shared with third parties.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;