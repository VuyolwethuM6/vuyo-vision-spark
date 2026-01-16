import { useState, useEffect } from 'react';
import { ExternalLink, Github, ArrowRight, Building2, GraduationCap, ShoppingCart, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import VivaImage from "@/assets/Viva.png";
// or relative path
// import VivaImage from "../assets/Viva.png";

const Projects = () => {
  const [filter, setFilter] = useState('all');

  const projects = [
    // {
    //   id: 1,
    //   title: "VMH Capital",
    //   category: "holding",
    //   icon: Building2,
    //   description: "Strategic holding company focused on African innovation and technology development",
    //   longDescription: "VMH Capital serves as the umbrella organization for multiple tech ventures across Africa. Our focus is on identifying, developing, and scaling innovative solutions that address real African challenges while building sustainable business models.",
    //   tech: ["Strategic Planning", "Investment", "Business Development", "African Markets"],
    //   status: "Active",
    //   link: "#",
    //   image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
    //   highlights: [
    //     "Multi-venture holding structure",
    //     "Focus on African market solutions",
    //     "Sustainable business model development",
    //     "Strategic investment planning"
    //   ]
    // },
    {
      id: 2,
      title: "VTS Studio",
      category: "edtech",
      icon: GraduationCap,
      description: "Educational technology platform for skills development and online learning",
      longDescription: "VTS Studio is an innovative EdTech platform designed to bridge the skills gap in African markets. We provide comprehensive learning experiences that combine traditional education with practical, industry-relevant skills training.",
      tech: ["React", "Node.js", "MongoDB", "Video Streaming", "LMS"],
      status: "Development",
      link: "https://viva-vts.vercel.app/",
      image: VivaImage,
      highlights: [
        "Interactive learning modules",
        "Skills assessment tools",
        "Industry certification pathways",
        "Community learning features"
      ]
    },
    {
      id: 3,
      title: "VM Essentials",
      category: "ecommerce",
      icon: ShoppingCart,
      description: "E-commerce platform specializing in essential products and services",
      longDescription: "VM Essentials is a comprehensive e-commerce solution focused on providing essential products and services to African communities. The platform emphasizes accessibility, affordability, and local sourcing.",
      tech: ["Shopify", "React", "Payment Integration", "Inventory Management"],
      status: "Planning",
      link: "#",
      image: "https://imag.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop",
      highlights: [
        "Local product sourcing",
        "Mobile-first design",
        "Multiple payment options",
        "Community marketplace features"
      ]
    },
    {
      id: 4,
      title: "GigEasy",
      category: "platform",
      icon: Users,
      description: "Marketplace platform connecting freelancers with opportunities across Africa",
      longDescription: "GigEasy is revolutionizing the gig economy in Africa by creating a trusted platform where skilled professionals can connect with clients. Our focus is on building long-term relationships and ensuring fair compensation for all parties.",
      tech: ["React Native", "Firebase", "Payment Processing", "Geolocation"],
      status: "Concept",
      link: "https://play.google.com/store/apps/details?id=io.ionic.zibonelefm1234&pcampaignid=web_share",
      image: "https://imag.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=600&fit=crop",
      highlights: [
        "Skills-based matching",
        "Secure payment system",
        "Rating and review system",
        "Mobile-optimized platform"
      ]
    },
    {
      id: 5,
      title: "Zibonele FM App",
      category: "platform",
      icon: Users,
      description: "Zibonele FM Streaming App is a mobile application developed to extend the reach of Zibonele FM 98.2, a prominent community radio station based in Khayelitsha, South Africa.",
      longDescription: "The Zibonele FM Streaming App is a mobile application developed to extend the reach of Zibonele FM 98.2, a prominent community radio station based in Khayelitsha, South Africa. The app allows users to stream live radio, view show schedules, and stay updated with station news directly from their smartphones. Built with Ionic React and Firebase, it delivers fast loading times, reliable streaming, and a clean, simple interface. The app was designed to accommodate users in low-data environments, ensuring accessibility for a wider audience. It is available on the Google Play Store under AppManiaZar (Pty) Ltd.",
      tech: ["React Native", "Firebase", "Payment Processing", "Geolocation"],
      status: "Concept",
      link: "https://play.google.com/store/apps/details?id=io.ionic.zibonelefm1234&pcampaignid=web_share",
      image: "/zibonele.png",
      highlights: [
        "Skills-based matching",
        "Secure payment system",
        "Rating and review system",
        "Mobile-optimized platform"
      ]
    }
  ];

  // --- changed: derive categories from projects and normalize labels ---
  const formatLabel = (id: string) => {
    const map: Record<string, string> = {
      holding: 'Holding Company',
      edtech: 'EdTech',
      ecommerce: 'E-commerce',
      platform: 'Platforms'
    };
    return map[id] ?? id.charAt(0).toUpperCase() + id.slice(1);
  };

  // normalize and trim category ids from data to avoid casing/whitespace issues
  const derivedCategoryIds = Array.from(
    new Set(
      projects
        .map(p => (p.category || '').toString().trim().toLowerCase())
        .filter(Boolean)
    )
  );

  const categories = [
    { id: 'all', label: 'All Projects' },
    ...derivedCategoryIds.map(id => ({ id, label: formatLabel(id) }))
  ];
  // --- end changed ---

  // --- changed: normalize comparison to lowercase ---
  const normalizedFilter = (filter || '').toString().trim().toLowerCase();
  const filteredProjects =
    normalizedFilter === 'all'
      ? projects
      : projects.filter(
          p => (p.category || '').toString().trim().toLowerCase() === normalizedFilter
        );
  // --- end changed ---

  // helper to toggle same filter back to 'all'
  const handleCategoryClick = (id: string) => {
    const norm = id.toString().trim().toLowerCase();
    setFilter(prev => (prev.toString().trim().toLowerCase() === norm ? 'all' : norm));
  };

 

  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 fade-in-up">
            <div className="inline-flex items-center space-x-2 glass-card px-4 py-2 rounded-full mb-6">
              <div className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
              <span className="text-sm font-medium text-muted-foreground">Projects & Ventures</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Building the <span className="gradient-text">Future</span>
            </h2>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Innovative projects and ventures that are transforming industries and 
              creating opportunities across the African continent.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12 fade-in-up stagger-1">
            {categories.map((category) => (
              <Button
                key={category.id}
                type="button"
                variant={normalizedFilter === category.id ? "default" : "outline"}
                size="sm"
                onClick={() => handleCategoryClick(category.id)}
                aria-pressed={normalizedFilter === category.id}
                className={`transition-all duration-300 ${
                  normalizedFilter === category.id 
                    ? 'btn-gradient text-white' 
                    : 'border-border/50 hover:border-primary/50'
                }`}
              >
                {category.label}
              </Button>
            ))}
          </div>

          {/* DEBUG: show filtered count and titles (remove when fixed)
          <div className="text-center mb-6 text-sm text-muted-foreground">
            <strong>Filtered:</strong> {filteredProjects.length} — {filteredProjects.map(p => p.title).join(', ') || 'none'}
          </div> */}
 
          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {filteredProjects.map((project, index) => (
              <div
                key={project.id}
                // force visible while debugging in case CSS makes it invisible
                style={{ display: 'block', opacity: 1 }}
                className={`glass-card p-6 rounded-2xl hover-lift fade-in-up stagger-${index + 1}`}
              >
                {/* Image: top of card */}
                <div className="w-full mb-4 overflow-hidden rounded-xl">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={`${project.title} image`}
                      loading="lazy"
                      className="w-full h-44 md:h-36 lg:h-48 object-cover "
                    />
                  ) : (
                    <div className="w-full h-44 md:h-36 lg:h-48 bg-muted/20 flex items-center justify-center text-sm text-muted-foreground">
                      No image
                    </div>
                  )}
                </div>

                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                      <project.icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">{project.title}</h3>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        project.status === 'Active' ? 'bg-green-500/20 text-green-400' :
                        project.status === 'Development' ? 'bg-blue-500/20 text-blue-400' :
                        project.status === 'Planning' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-purple-500/20 text-purple-400'
                      }`}>
                        {project.status}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-3 py-1 bg-muted/50 rounded-full text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.tech.length > 3 && (
                    <span className="text-xs px-3 py-1 bg-muted/50 rounded-full text-muted-foreground">
                      +{project.tech.length - 3} more
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="ghost" size="sm" className="text-primary hover:text-primary-glow">
                        Learn More
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl glass-card border-border/20">
                      <DialogHeader>
                        <DialogTitle className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                            <project.icon className="w-4 h-4 text-white" />
                          </div>
                          <span>{project.title}</span>
                        </DialogTitle>
                        <DialogDescription className="text-left pt-4">
                          {project.longDescription}
                        </DialogDescription>
                      </DialogHeader>
                      
                      <div className="space-y-6 pt-4">
                        <div>
                          <h4 className="font-semibold mb-3">Key Highlights</h4>
                          <ul className="space-y-2">
                            {project.highlights.map((highlight, i) => (
                              <li key={i} className="flex items-center text-sm text-muted-foreground">
                                <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3" />
                                {highlight}
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <div>
                          <h4 className="font-semibold mb-3">Technologies</h4>
                          <div className="flex flex-wrap gap-2">
                            {project.tech.map((tech) => (
                              <span
                                key={tech}
                                className="text-xs px-3 py-1 bg-muted/50 rounded-full text-muted-foreground"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>

                  <div className="flex space-x-2">
                    {project.link && (
                      <Button
                      variant="ghost"
                      size="sm"
                      className="p-2"
                      onClick={() => window.open(project.link, '_blank')}
                      aria-label={`Visit ${project.title} external link`}
                      >
                      <ExternalLink className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;