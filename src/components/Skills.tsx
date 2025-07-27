import { useEffect, useRef, useState } from 'react';
import { Code, Database, Palette, Users, Brain, Zap } from 'lucide-react';

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const techSkills = [
    { name: "React & TypeScript", level: 90, icon: Code },
    { name: "Firebase & Supabase", level: 85, icon: Database },
    { name: "BreezyHR & Zapier", level: 95, icon: Zap },
    { name: "Power Apps & Excel", level: 80, icon: Palette },
    { name: "WordPress & Flutter", level: 75, icon: Code },
    { name: "System Architecture", level: 88, icon: Brain }
  ];

  const softSkills = [
    { name: "Leadership & Management", level: 92, icon: Users },
    { name: "Strategic Thinking", level: 95, icon: Brain },
    { name: "Problem Solving", level: 90, icon: Zap },
    { name: "Communication", level: 88, icon: Users },
    { name: "Project Management", level: 85, icon: Palette },
    { name: "Tutoring & Mentoring", level: 93, icon: Brain }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  const SkillBar = ({ skill, index, category }: { skill: any, index: number, category: string }) => (
    <div className={`space-y-3 fade-in-up stagger-${index + 1}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
            <skill.icon className="w-4 h-4 text-white" />
          </div>
          <span className="font-medium">{skill.name}</span>
        </div>
        <span className="text-sm text-muted-foreground font-medium">{skill.level}%</span>
      </div>
      
      <div className="progress-bar h-3">
        <div 
          className="progress-fill"
          style={{
            width: isVisible ? `${skill.level}%` : '0%',
            transitionDelay: `${index * 0.1}s`
          }}
        />
      </div>
    </div>
  );

  return (
    <section id="skills" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 fade-in-up">
            <div className="inline-flex items-center space-x-2 glass-card px-4 py-2 rounded-full mb-6">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="text-sm font-medium text-muted-foreground">Skills & Expertise</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Technical <span className="gradient-text">Excellence</span> &<br />
              Leadership Skills
            </h2>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              A comprehensive blend of technical expertise and soft skills developed 
              through years of hands-on experience and continuous learning.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Technical Skills */}
            <div className="space-y-8 fade-in-up stagger-1">
              <div className="text-center lg:text-left">
                <h3 className="text-2xl md:text-3xl font-bold mb-4">
                  Technical Stack
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Proficiency in modern technologies and tools for building 
                  scalable, efficient systems and applications.
                </p>
              </div>

              <div className="glass-card p-6 md:p-8 rounded-2xl space-y-6">
                {techSkills.map((skill, index) => (
                  <SkillBar 
                    key={skill.name} 
                    skill={skill} 
                    index={index} 
                    category="tech" 
                  />
                ))}
              </div>

              {/* Tech Highlights */}
              <div className="grid grid-cols-2 gap-4">
                <div className="glass-card p-4 rounded-xl text-center">
                  <div className="text-2xl font-bold gradient-text mb-1">5+</div>
                  <div className="text-sm text-muted-foreground">Years Experience</div>
                </div>
                <div className="glass-card p-4 rounded-xl text-center">
                  <div className="text-2xl font-bold gradient-text mb-1">15+</div>
                  <div className="text-sm text-muted-foreground">Technologies</div>
                </div>
              </div>
            </div>

            {/* Soft Skills */}
            <div className="space-y-8 fade-in-up stagger-2">
              <div className="text-center lg:text-left">
                <h3 className="text-2xl md:text-3xl font-bold mb-4">
                  Leadership & Soft Skills
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Essential interpersonal and management capabilities that drive 
                  team success and organizational growth.
                </p>
              </div>

              <div className="glass-card p-6 md:p-8 rounded-2xl space-y-6">
                {softSkills.map((skill, index) => (
                  <SkillBar 
                    key={skill.name} 
                    skill={skill} 
                    index={index} 
                    category="soft" 
                  />
                ))}
              </div>

              {/* Soft Skills Highlights */}
              <div className="grid grid-cols-2 gap-4">
                <div className="glass-card p-4 rounded-xl text-center">
                  <div className="text-2xl font-bold gradient-text mb-1">100+</div>
                  <div className="text-sm text-muted-foreground">Students Tutored</div>
                </div>
                <div className="glass-card p-4 rounded-xl text-center">
                  <div className="text-2xl font-bold gradient-text mb-1">50+</div>
                  <div className="text-sm text-muted-foreground">Projects Led</div>
                </div>
              </div>
            </div>
          </div>

          {/* Certifications & Learning */}
          <div className="mt-16 fade-in-up stagger-3">
            <div className="text-center mb-8">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Certifications & Continuous Learning
              </h3>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="glass-card p-6 rounded-2xl text-center hover-lift">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold mb-2">BSc Physics (Honours)</h4>
                <p className="text-sm text-muted-foreground">
                  Strong analytical and problem-solving foundation
                </p>
              </div>

              <div className="glass-card p-6 rounded-2xl text-center hover-lift">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold mb-2">Power Apps (In Progress)</h4>
                <p className="text-sm text-muted-foreground">
                  Advanced business application development
                </p>
              </div>

              <div className="glass-card p-6 rounded-2xl text-center hover-lift">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold mb-2">CPC Medical Coding</h4>
                <p className="text-sm text-muted-foreground">
                  Healthcare systems and compliance expertise
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;