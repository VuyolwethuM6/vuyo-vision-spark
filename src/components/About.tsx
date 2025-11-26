import { Heart, Lightbulb, BookOpen, Award } from 'lucide-react';

const About = () => {
  const coreBeliefs = [
    {
      icon: Heart,
      title: "Integrity",
      description: "Building trust through honest, transparent, and ethical practices in every interaction."
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Embracing creative solutions and cutting-edge technologies to solve complex problems."
    },
    {
      icon: BookOpen,
      title: "Self-Education",
      description: "Committed to continuous learning and personal growth through knowledge acquisition."
    },
    {
      icon: Award,
      title: "Ownership",
      description: "Taking full responsibility for outcomes and driving results with accountability."
    }
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 fade-in-up">
            <div className="inline-flex items-center space-x-2 glass-card px-4 py-2 rounded-full mb-6">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="text-sm font-medium text-muted-foreground">About Me</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Empowering <span className="gradient-text">"The World"</span> through 
              <br />Systems & Education
            </h2>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              I am a Junior Full Stack Developer, Systems Architect, and Recruitment Technologist with a passion
               for entrepreneurship and education. 
               I focus on building solutions that transform how people learn, work, and grow across
               the African continent.
            </p>
          </div>

          {/* Personal Mission */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="space-y-6 fade-in-up stagger-1">
              <h3 className="text-2xl md:text-3xl font-bold">Life Mission</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                My mission is to build a lasting legacy through education, technology, 
                and system-driven innovation. I design sustainable platforms that empower 
                individuals and communities to reach their full potential.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                From recruitment technologies to educational platforms, my work is guided by a single vision:
                <span className="font-medium"> enabling transformation in the modern digital economy</span>.
              </p>
              
              <div className="glass-card p-6 rounded-2xl">
                <blockquote className="text-lg font-medium italic text-foreground/90">
                  "Success is not just about personal achievement, but about creating 
                  systems that enable others to succeed long after we're gone."
                </blockquote>
                <cite className="text-sm text-muted-foreground mt-3 block">— Vuyolwethu Mabhuleka</cite>
              </div>
            </div>

            <div className="space-y-6 fade-in-up stagger-2">
              <h3 className="text-2xl md:text-3xl font-bold">Current Focus</h3>
              <div className="space-y-4">
                {/* <div className="glass-card p-4 rounded-xl hover-lift">
                  <h4 className="font-semibold text-primary mb-2">VMH Capital</h4>
                  <p className="text-sm text-muted-foreground">
                    Building a holding company that incubates innovative African tech solutions
                  </p>
                </div> */}
                
                <div className="glass-card p-4 rounded-xl hover-lift">
                  <h4 className="font-semibold text-secondary mb-2">VTS Studio</h4>
                  <p className="text-sm text-muted-foreground">
                    Developing educational technology platforms for skills development especially in STEM.
                  </p>
                </div>
                
                <div className="glass-card p-4 rounded-xl hover-lift">
                  <h4 className="font-semibold text-primary mb-2">Recruitment Tech</h4>
                  <p className="text-sm text-muted-foreground">
                    Creating automated systems for modern recruitment and talent management
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Core Beliefs */}
          <div className="fade-in-up stagger-3">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold mb-4">Core Beliefs</h3>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                The fundamental principles that guide every decision and drive every project
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {coreBeliefs.map((belief, index) => (
                <div 
                  key={belief.title}
                  className={`glass-card p-6 rounded-2xl hover-lift text-center fade-in-up stagger-${index + 1}`}
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center mx-auto mb-4">
                    <belief.icon className="w-6 h-6 text-white" />
                  </div>
                  
                  <h4 className="text-lg font-semibold mb-3">{belief.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {belief.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
