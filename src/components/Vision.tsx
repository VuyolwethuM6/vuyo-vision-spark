import { Target, TrendingUp, Globe, Users, BookOpen, Building } from 'lucide-react';

const Vision = () => {
  const visionPoints = [
    {
      icon: Globe,
      title: "Digital Empowerment",
      description: "Creating technology solutions that bridge the digital divide across African communities",
      timeline: "2025-2027"
    },
    {
      icon: BookOpen,
      title: "Educational Systems",
      description: "Building comprehensive learning platforms that make quality education accessible to all",
      timeline: "2026-2028"
    },
    {
      icon: Building,
      title: "Legacy Infrastructure",
      description: "Establishing sustainable business systems and trust structures for generational impact",
      timeline: "2028-2030"
    },
    {
      icon: Users,
      title: "Community Development",
      description: "Fostering entrepreneurship and innovation within African tech ecosystems",
      timeline: "2025-2035"
    }
  ];

  const milestones = [
    {
      year: "2025",
      title: "VMH Capital Launch",
      description: "Official launch of holding company with first investment rounds",
      status: "in-progress"
    },
    {
      year: "2026",
      title: "VTS Studio Beta",
      description: "Educational platform launch with pilot programs",
      status: "planned"
    },
    {
      year: "2027",
      title: "Market Expansion",
      description: "Expand operations across 5 African countries",
      status: "planned"
    },
    {
      year: "2028",
      title: "Trust Establishment",
      description: "Create educational trust and succession planning systems",
      status: "future"
    },
    {
      year: "2030",
      title: "Regional Impact",
      description: "Achieve sustainable impact across Southern Africa",
      status: "future"
    },
    {
      year: "2035",
      title: "Continental Legacy",
      description: "Establish lasting systems for African tech development",
      status: "future"
    }
  ];

  return (
    <section id="vision" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 fade-in-up">
            <div className="inline-flex items-center space-x-2 glass-card px-4 py-2 rounded-full mb-6">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="text-sm font-medium text-muted-foreground">Vision & Future</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Building a <span className="gradient-text">Legacy</span> for<br />
              African Innovation
            </h2>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              A comprehensive roadmap for creating sustainable systems that will empower 
              future generations and drive technological advancement across the continent.
            </p>
          </div>

          {/* Vision Pillars */}
          <div className="grid md:grid-cols-2 gap-8 mb-20">
            {visionPoints.map((point, index) => (
              <div 
                key={point.title}
                className={`glass-card p-6 md:p-8 rounded-2xl hover-lift fade-in-up stagger-${index + 1}`}
              >
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center flex-shrink-0">
                    <point.icon className="w-6 h-6 text-white" />
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold">{point.title}</h3>
                      <span className="text-xs px-3 py-1 bg-primary/20 text-primary rounded-full">
                        {point.timeline}
                      </span>
                    </div>
                    
                    <p className="text-muted-foreground leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mission Statement */}
          <div className="glass-card p-8 md:p-12 rounded-3xl mb-20 text-center fade-in-up stagger-3">
            <div className="max-w-4xl mx-auto">
              <h3 className="text-2xl md:text-3xl font-bold mb-6">Core Mission</h3>
              <blockquote className="text-lg md:text-xl font-light leading-relaxed text-foreground/90 italic mb-6">
                "To create a sustainable ecosystem of education, technology, and entrepreneurship 
                that empowers African communities to build their own digital futures, while 
                establishing systems that will continue to generate positive impact for generations to come."
              </blockquote>
              <cite className="text-muted-foreground">— Vuyolwethu Mabhuleka, Founder</cite>
            </div>
          </div>

          {/* Roadmap Timeline */}
          <div className="fade-in-up stagger-4">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold mb-4">Strategic Roadmap</h3>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Key milestones and achievements planned for the next decade
              </p>
            </div>

            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-8 md:left-1/2 top-0 w-px h-full bg-gradient-to-b from-primary via-secondary to-transparent" />

              <div className="space-y-8">
                {milestones.map((milestone, index) => (
                  <div 
                    key={milestone.year}
                    className={`relative flex items-center ${
                      index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                  >
                    {/* Timeline Dot */}
                    <div className={`absolute left-8 md:left-1/2 w-4 h-4 rounded-full border-4 border-background transform md:-translate-x-1/2 ${
                      milestone.status === 'in-progress' 
                        ? 'bg-green-500 animate-pulse' 
                        : milestone.status === 'planned'
                        ? 'bg-primary'
                        : 'bg-muted'
                    }`} />

                    {/* Content */}
                    <div className={`w-full md:w-5/12 ml-16 md:ml-0 ${
                      index % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'
                    }`}>
                      <div className="glass-card p-6 rounded-2xl hover-lift">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-2xl font-bold gradient-text">{milestone.year}</span>
                          <span className={`text-xs px-3 py-1 rounded-full ${
                            milestone.status === 'in-progress' 
                              ? 'bg-green-500/20 text-green-400' 
                              : milestone.status === 'planned'
                              ? 'bg-blue-500/20 text-blue-400'
                              : 'bg-purple-500/20 text-purple-400'
                          }`}>
                            {milestone.status === 'in-progress' ? 'In Progress' :
                             milestone.status === 'planned' ? 'Planned' : 'Future'}
                          </span>
                        </div>
                        
                        <h4 className="text-lg font-semibold mb-2">{milestone.title}</h4>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          {milestone.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Impact Goals */}
          <div className="mt-20 fade-in-up stagger-5">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold mb-4">Expected Impact by 2035</h3>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              <div className="glass-card p-6 rounded-2xl text-center hover-lift">
                <div className="text-4xl font-bold gradient-text mb-2">10K+</div>
                <div className="text-sm text-muted-foreground">Students Educated</div>
              </div>
              
              <div className="glass-card p-6 rounded-2xl text-center hover-lift">
                <div className="text-4xl font-bold gradient-text mb-2">100+</div>
                <div className="text-sm text-muted-foreground">Businesses Supported</div>
              </div>
              
              <div className="glass-card p-6 rounded-2xl text-center hover-lift">
                <div className="text-4xl font-bold gradient-text mb-2">5</div>
                <div className="text-sm text-muted-foreground">Countries Impacted</div>
              </div>
              
              <div className="glass-card p-6 rounded-2xl text-center hover-lift">
                <div className="text-4xl font-bold gradient-text mb-2">$10M+</div>
                <div className="text-sm text-muted-foreground">Economic Value Created</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Vision;