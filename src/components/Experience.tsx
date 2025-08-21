import { Calendar, MapPin, ExternalLink, Mail, Phone, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import portrait from '@/assets/pythons.jpg';
import vmLogo from '@/assets/present.jpg';

// Types for experience references
 type Reference = {
   name: string;
   role: string;
   quote: string;
   contact?: { email?: string; phone?: string; linkedin?: string };
   avatar?: string;
 };
 type ExperienceItem = {
   title: string;
   company: string;
   period: string;
   location: string;
   description: string;
   responsibilities: string[];
   technologies: string[];
   achievements: string[];
   current: boolean;
   reference?: Reference;
 };

const Experience = () => {
  const experiences: ExperienceItem[] = [
    {
      title: "Recruiter Systems Administrator",
      company: "Current Role",
      period: "2025 - Present",
      location: "Remote",
      description: "Leading recruitment technology initiatives and system optimization for modern talent acquisition.",
      responsibilities: [
        "Architecting and implementing BreezyHR automation workflows",
        "Developing Zapier integrations for seamless data flow",
        "Creating advanced Excel automation and reporting systems",
        "Optimizing recruitment processes for efficiency and accuracy",
        "Training teams on system utilization and best practices"
      ],
      technologies: ["BreezyHR", "Zapier", "Excel VBA", "Power Apps", "API Integration"],
      achievements: [
        "Reduced recruitment processing time by 60%",
        "Implemented automated candidate tracking system",
        "Streamlined interview scheduling and feedback collection"
      ],
      reference: {
        name: "Faith Zwane",
        role: "Head of Talent Acquisition",
        avatar: '../assets/vuyolwethu-portrait.jpg',
        quote: "Vuyolwethu brings a strategic mindset and exceptional technical depth to recruitment systems—our efficiency and candidate experience improved dramatically under his guidance.",
        contact: { email: "faith.ndlovu@capaciti.org.za", phone: "+27 82 123 4567", linkedin: "https://linkedin.com/in/faith-ndlovu" }
      },
      current: true
    },
    {
      title: "Full Stack Developer",
      company: "AppManiaZar",
      period: "2023 - 2024",
      location: "Cape Town, South Africa",
      description: "Developed comprehensive web and mobile applications using modern technology stacks.",
      responsibilities: [
        "Built responsive web applications using React and TypeScript",
        "Developed WordPress themes and custom plugins",
        "Created cross-platform mobile apps with Flutter",
        "Implemented database solutions and API integrations",
        "Collaborated with design teams for optimal user experiences"
      ],
      technologies: ["React", "TypeScript", "WordPress", "Flutter", "Firebase", "MySQL"],
      achievements: [
        "Delivered 12+ client projects successfully",
        "Improved app performance by 40% through optimization",
        "Led development of company's flagship mobile application"
      ],
      reference: {
        name: "Michael Jacobs",
        role: "CEO, AppManiaZar",
        avatar: '../assets/vuyolwethu-portrait.jpg',
        quote: "Dependable, detail‑oriented, and proactive—he transformed ideas into polished products that clients loved.",
        contact: { email: "michael.jacobs@example.com", phone: "+27 83 555 1234", linkedin: "https://linkedin.com/in/michael-jacobs" }
      },
      current: false
    },
    {
      title: "Physics Tutor & Systems Developer",
      company: "Freelance",
      period: "2020 - Present",
      location: "South Africa",
      description: "Providing personalized physics education while developing educational technology solutions.",
      responsibilities: [
        "Tutoring high school and university-level physics",
        "Developing educational content and learning materials",
        "Creating digital learning tools and assessment systems",
        "Building student management and progress tracking systems",
        "Mentoring students in STEM career development"
      ],
      technologies: ["Educational Tools", "Content Creation", "Learning Management Systems", "Notion", "Excel"],
      achievements: [
        "Successfully tutored 100+ students",
        "Achieved 95% student satisfaction rate",
        "Developed comprehensive learning tracking system"
      ],
      reference: {
        name: "Dr. Lerato Khoza",
        role: "Academic Coordinator",
        avatar: '../assets/vuyolwethu-portrait.jpg',
        quote: "His patience and clarity helped students excel while his systems improved how we track learning outcomes.",
        contact: { email: "lerato.khoza@example.com", phone: "+27 72 987 6543", linkedin: "https://linkedin.com/in/lerato-khoza" }
      },
      current: true
    }
  ];

  return (
    <section id="experience" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 fade-in-up">
            <div className="inline-flex items-center space-x-2 glass-card px-4 py-2 rounded-full mb-6">
              <div className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
              <span className="text-sm font-medium text-muted-foreground">Professional Journey</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Experience & <span className="gradient-text">Growth</span>
            </h2>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              A timeline of professional development, key achievements, and the evolution 
              of my expertise in technology and systems architecture.
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="timeline-line" />

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <div 
                  key={index}
                  className={`relative pl-12 fade-in-up stagger-${index + 1}`}
                >
                  {/* Timeline Dot */}
                  <div className={`absolute left-0 w-8 h-8 rounded-full border-4 border-background flex items-center justify-center ${
                    exp.current 
                      ? 'bg-gradient-to-br from-primary to-secondary animate-pulse' 
                      : 'bg-muted'
                  }`}>
                    {exp.current && (
                      <div className="w-2 h-2 bg-white rounded-full" />
                    )}
                  </div>

                  {/* Experience Card */}
                  <div className="glass-card p-6 md:p-8 rounded-2xl hover-lift">
                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                      <div>
                        <h3 className="text-xl md:text-2xl font-bold mb-1">{exp.title}</h3>
                        <p className="text-lg text-primary font-medium">{exp.company}</p>
                      </div>
                      
                      <div className="flex flex-col md:items-end mt-3 md:mt-0">
                        <div className="flex items-center text-sm text-muted-foreground mb-1">
                          <Calendar className="w-4 h-4 mr-2" />
                          {exp.period}
                        </div>
                        <div className="flex items-center text-sm text-muted-foreground">
                          <MapPin className="w-4 h-4 mr-2" />
                          {exp.location}
                        </div>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {exp.description}
                    </p>

                    {/* Key Responsibilities */}
                    <div className="mb-6">
                      <h4 className="font-semibold mb-3">Key Responsibilities</h4>
                      <ul className="space-y-2">
                        {exp.responsibilities.map((resp, i) => (
                          <li key={i} className="flex items-start text-sm text-muted-foreground">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                            {resp}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div className="mb-6">
                      <h4 className="font-semibold mb-3">Technologies & Tools</h4>
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="text-xs px-3 py-1 bg-muted/50 rounded-full text-muted-foreground"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Achievements */}
                    <div className="mb-6">
                      <h4 className="font-semibold mb-3">Key Achievements</h4>
                      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
                        {exp.achievements.map((achievement, i) => (
                          <div key={i} className="bg-muted/30 p-3 rounded-lg">
                            <p className="text-xs text-muted-foreground leading-relaxed">
                              {achievement}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Recommendation & Reference */}
                    {exp.reference ? (
                      <div className="mb-6">
                        <h4 className="font-semibold mb-3">Recommendation & Reference</h4>
                        <div className="flex items-start gap-4 p-4 rounded-xl bg-muted/30 border border-border">
                          <Avatar className="h-12 w-12">
                            <AvatarImage src={exp.reference.avatar || "/placeholder.svg"} alt={`${exp.reference.name} profile`} />
                            <AvatarFallback>
                              {(exp.reference.name || "R").split(' ').map((n) => n[0]).slice(0, 2).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <p className="italic text-sm text-muted-foreground break-words">{exp.reference.quote}</p>
                            <div className="mt-3 space-y-2">
                              <div className="flex flex-wrap items-center gap-2 text-sm">
                                <div className="font-semibold text-foreground break-words">{exp.reference.name}</div>
                                <span className="text-muted-foreground">• {exp.reference.role}</span>
                              </div>
                              <div className="grid grid-cols-1 gap-2 text-xs text-muted-foreground">
                                {exp.reference.contact?.email && (
                                  <a href={`mailto:${exp.reference.contact.email}`} className="flex items-center hover:text-primary transition-colors break-words">
                                    <Mail className="w-3.5 h-3.5 mr-1" /> {exp.reference.contact.email}
                                  </a>
                                )}
                                {exp.reference.contact?.phone && (
                                  <a href={`tel:${exp.reference.contact.phone}`} className="flex items-center hover:text-primary transition-colors break-words">
                                    <Phone className="w-3.5 h-3.5 mr-1" /> {exp.reference.contact.phone}
                                  </a>
                                )}
                                {exp.reference.contact?.linkedin && (
                                  <a href={exp.reference.contact.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-primary transition-colors break-all">
                                    <Linkedin className="w-3.5 h-3.5 mr-1" /> LinkedIn
                                  </a>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="mb-6">
                        <h4 className="font-semibold mb-3">Recommendation & Reference</h4>
                        <div className="flex items-start gap-4 p-4 rounded-xl bg-muted/20 border border-dashed border-border text-muted-foreground">
                          <Avatar className="h-12 w-12">
                            <AvatarImage src="/placeholder.svg" alt="Reference avatar placeholder" />
                            <AvatarFallback>RF</AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <p className="italic text-sm break-words">Add a manager/client recommendation for this role.</p>
                            <div className="mt-3 grid grid-cols-1 gap-2 text-xs">
                              <span className="flex items-center break-words"><Mail className="w-3.5 h-3.5 mr-1" /> email@example.com</span>
                              <span className="flex items-center break-words"><Phone className="w-3.5 h-3.5 mr-1" /> +27 00 000 0000</span>
                              <span className="flex items-center break-all"><Linkedin className="w-3.5 h-3.5 mr-1" /> LinkedIn URL</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Status Badge */}
                    {exp.current && (
                      <div className="flex items-center justify-between">
                        <div className="inline-flex items-center space-x-2">
                          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                          <span className="text-sm font-medium text-green-400">Currently Active</span>
                        </div>
                        
                        <a
                          href="https://www.linkedin.com/in/vuyolwethu-m/"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Button variant="ghost" size="sm" className="text-primary hover:text-primary-glow">
                          <ExternalLink className="w-4 h-4" />
                          </Button>
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Summary Stats */}
          <div className="mt-16 grid md:grid-cols-4 gap-6 fade-in-up stagger-4">
            <div className="glass-card p-6 rounded-2xl text-center">
              <div className="text-3xl font-bold gradient-text mb-2">5+</div>
              <div className="text-sm text-muted-foreground">Years Experience</div>
            </div>
            
            <div className="glass-card p-6 rounded-2xl text-center">
              <div className="text-3xl font-bold gradient-text mb-2">3</div>
              <div className="text-sm text-muted-foreground">Major Roles</div>
            </div>
            
            <div className="glass-card p-6 rounded-2xl text-center">
              <div className="text-3xl font-bold gradient-text mb-2">50+</div>
              <div className="text-sm text-muted-foreground">Projects Completed</div>
            </div>
            
            <div className="glass-card p-6 rounded-2xl text-center">
              <div className="text-3xl font-bold gradient-text mb-2">100+</div>
              <div className="text-sm text-muted-foreground">Students Mentored</div>
            </div>
          </div>

          {/* Key Moments Gallery */}
          <div className="mt-16 fade-in-up">
            <div className="text-center mb-8">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">Key Moments</h3>
              <p className="text-muted-foreground">A snapshot of meaningful milestones in my professional journey.</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="overflow-hidden hover-scale">
                <AspectRatio ratio={4/3}>
                  <img src={portrait} alt="Professional portrait" className="h-full w-full object-cover" loading="lazy" />
                </AspectRatio>
                <CardContent className="pt-4">
                  <p className="text-sm font-medium">Mentoring & Community</p>
                  <p className="text-xs text-muted-foreground">Guiding students and junior developers (2020–Present)</p>
                </CardContent>
              </Card>

              <Card className="overflow-hidden hover-scale">
                <AspectRatio ratio={16/9}>
                  <img src={vmLogo} alt="VM brand milestone" className="h-full w-full object-contain bg-muted/30" loading="lazy" />
                </AspectRatio>
                <CardContent className="pt-4">
                  <p className="text-sm font-medium">Brand & Product Launches</p>
                  <p className="text-xs text-muted-foreground">Delivering products from concept to launch</p>
                </CardContent>
              </Card>

              <Card className="overflow-hidden hover-scale">
                <AspectRatio ratio={16/9}>
                  <img src="/placeholder.svg" alt="Conference or workshop session" className="h-full w-full object-cover" loading="lazy" />
                </AspectRatio>
                <CardContent className="pt-4">
                  <p className="text-sm font-medium">Workshops & Continuous Learning</p>
                  <p className="text-xs text-muted-foreground">Sharpening skills through hands‑on sessions</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;