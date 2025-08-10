import { Code, Database, Palette, Users, Brain, Zap, Star } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { Badge } from '@/components/ui/badge';

// Technology icons as SVG components
const ReactIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
    <path d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.53 0-3.124.34-4.652 1.058 3.952 2.086 6.647 5.222 7.42 8.29-2.698-1.756-5.469-2.528-8.394-2.528-.857 0-1.704.086-2.52.236.346-1.356 1.052-2.614 1.763-3.567C6.656 3.126 5.802 3 4.9 3 2.25 3 0 4.25 0 6c0 1.75 2.25 3 4.9 3 .857 0 1.704-.086 2.52-.236-.346 1.356-1.052 2.614-1.763 3.567 1.53.67 3.124 1.01 4.652 1.01 3.952 0 7.42-1.058 9.29-2.647C23.42 8.944 20.952 3.314 16.878 1.314z"/>
  </svg>
);

const TypeScriptIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
    <path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z"/>
  </svg>
);

const FirebaseIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
    <path d="M3.89 15.672L6.255.461A.542.542 0 0 1 7.27.288l2.543 4.771zm16.794 3.692l-2.25-16a.54.54 0 0 0-.919-.295L3.316 19.365l7.856 4.427a1.621 1.621 0 0 0 1.588 0zM14.3 7.147l-1.82-3.482a.542.542 0 0 0-.96 0L3.53 17.984z"/>
  </svg>
);

const SupabaseIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
    <path d="M21.362 11.214c0 5.549-4.813 10.361-10.362 10.361S.638 16.763.638 11.214C.638 5.665 5.45.853 11 .853s10.362 4.812 10.362 10.361zM5.68 8.18c0-.55.45-1 1-1h2.5c.55 0 1 .45 1 1v2.5c0 .55-.45 1-1 1h-2.5c-.55 0-1-.45-1-1zm0 5.5c0-.55.45-1 1-1h2.5c.55 0 1 .45 1 1v2.5c0 .55-.45 1-1 1h-2.5c-.55 0-1-.45-1-1zm5.5-5.5c0-.55.45-1 1-1h2.5c.55 0 1 .45 1 1v2.5c0 .55-.45 1-1 1h-2.5c-.55 0-1-.45-1-1zm0 5.5c0-.55.45-1 1-1h2.5c.55 0 1 .45 1 1v2.5c0 .55-.45 1-1 1h-2.5c-.55 0-1-.45-1-1z"/>
  </svg>
);

const BreezyIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
  </svg>
);

const ZapierIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
    <path d="M15.6 11.04A1.04 1.04 0 0 1 14.56 10h-4.8a1.04 1.04 0 0 1-.88-1.61l2.4-4.8a1.04 1.04 0 0 1 1.76 0l2.4 4.8a1.04 1.04 0 0 1-.88 1.61zm-4.8 2h4.8a1.04 1.04 0 0 1 .88 1.61l-2.4 4.8a1.04 1.04 0 0 1-1.76 0l-2.4-4.8a1.04 1.04 0 0 1 .88-1.61z"/>
  </svg>
);

const PowerAppsIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
    <path d="M12 2L2 7v10c0 5.55 3.84 9.74 9 11 5.16-1.26 9-5.45 9-11V7l-10-5zM12 15.99h7c-.53 4.12-3.28 7.79-7 8.94V16H5V9.3l7-3.11v9.8z"/>
  </svg>
);

const ExcelIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm-1 1v5h5v10H6V3h7z"/>
    <path d="M8 12l2 2-2 2 1.4 1.4L12 15.4l2.6 2.6L16 16l-2-2 2-2-1.4-1.4L12 12.6 9.4 10 8 11.4z"/>
  </svg>
);

const WordPressIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
  </svg>
);

const FlutterIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
    <path d="M14.314 0L2.3 12 6 15.7 21.684.013h-7.357zm.014 11.072L7.857 17.53l6.47 6.47H21.7l-6.47-6.468.09-.09z"/>
  </svg>
);

const PlusIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
  </svg>
);

const techSkills = [
  { 
    name: 'React & TypeScript', 
    level: 5, 
    icons: [ReactIcon, TypeScriptIcon],
    description: 'Modern frontend development'
  },
  { 
    name: 'Firebase & Supabase', 
    level: 4, 
    icons: [FirebaseIcon, SupabaseIcon],
    description: 'Backend as a Service'
  },
  { 
    name: 'BreezyHR & Zapier', 
    level: 5, 
    icons: [BreezyIcon, ZapierIcon],
    description: 'HR automation & integrations'
  },
  { 
    name: 'Power Apps & Excel', 
    level: 4, 
    icons: [PowerAppsIcon, ExcelIcon],
    description: 'Microsoft business tools'
  },
  { 
    name: 'WordPress & Flutter', 
    level: 4, 
    icons: [WordPressIcon, FlutterIcon],
    description: 'Web & mobile development'
  },
  { 
    name: 'System Architecture', 
    level: 5, 
    icons: [Brain],
    description: 'Technical leadership'
  },
];

const softSkills = [
  { name: 'Leadership & Management', level: 5, icon: Users, description: 'Team leadership' },
  { name: 'Strategic Thinking', level: 5, icon: Brain, description: 'Strategic planning' },
  { name: 'Problem Solving', level: 5, icon: Zap, description: 'Analytical thinking' },
  { name: 'Communication', level: 4, icon: Users, description: 'Clear communication' },
  { name: 'Project Management', level: 4, icon: Palette, description: 'Project coordination' },
  { name: 'Tutoring & Mentoring', level: 5, icon: Brain, description: 'Knowledge sharing' },
];

const certifications = [
  {
    title: 'BSc Physics (Honours)',
    issuer: 'University',
    status: 'Completed',
    date: '2018',
    image: '/placeholder.svg',
    orientation: 'landscape' as const,
  },
  {
    title: 'Power Apps (In Progress)',
    issuer: 'Microsoft',
    status: 'In Progress',
    date: '2025',
    image: 'src/assets/capaciti.jfif',
    orientation: 'portrait' as const,
  },
  {
    title: 'CPC Medical Coding',
    issuer: 'AAPC',
    status: 'Completed',
    date: '2022',
    image: 'src/assets/yes-ai-cert.png',
    orientation: 'portrait' as const,
  },
];

const StarRating = ({ rating }: { rating: number }) => {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${
            i < rating 
              ? 'fill-yellow-400 text-yellow-400' 
              : 'text-gray-300'
          }`}
        />
      ))}
    </div>
  );
};

const TechSkillCard = ({ skill }: { skill: { name: string; level: number; icons: any[]; description: string } }) => {
  return (
    <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {skill.icons.map((Icon, index) => (
              <div key={index} className="flex items-center">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-sm">
                  {typeof Icon === 'function' ? <Icon className="w-5 h-5 text-white" /> : <Icon size={20} className="text-white" />}
                </div>
                {index < skill.icons.length - 1 && (
                  <PlusIcon className="w-4 h-4 text-muted-foreground mx-1" />
                )}
              </div>
            ))}
          </div>
          <StarRating rating={skill.level} />
        </div>
      </CardHeader>
      <CardContent>
        <CardTitle className="text-lg mb-2">{skill.name}</CardTitle>
        <CardDescription className="text-sm">{skill.description}</CardDescription>
      </CardContent>
    </Card>
  );
};

const SoftSkillCard = ({ skill }: { skill: { name: string; level: number; icon: any; description: string } }) => {
  const Icon = skill.icon;
  return (
    <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-teal-600 flex items-center justify-center shadow-sm">
            <Icon className="w-5 h-5 text-white" />
          </div>
          <StarRating rating={skill.level} />
        </div>
      </CardHeader>
      <CardContent>
        <CardTitle className="text-lg mb-2">{skill.name}</CardTitle>
        <CardDescription className="text-sm">{skill.description}</CardDescription>
      </CardContent>
    </Card>
  );
};

const Skills = () => {
  return (
    <section id="skills" className="py-24 relative">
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
              A clean, readable overview of technical strengths and leadership capabilities.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Technical Skills */}
            <div className="space-y-8 fade-in-up">
              <div className="text-center lg:text-left">
                <h3 className="text-2xl md:text-3xl font-bold mb-4">Technical Stack</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Modern tools and platforms used to deliver scalable systems.
                </p>
              </div>
              <div className="grid gap-4">
                {techSkills.map((skill) => (
                  <TechSkillCard key={skill.name} skill={skill} />
                ))}
              </div>
              {/* Highlights */}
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
            <div className="space-y-8 fade-in-up">
              <div className="text-center lg:text-left">
                <h3 className="text-2xl md:text-3xl font-bold mb-4">Leadership & Soft Skills</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Interpersonal strengths that enable team performance and growth.
                </p>
              </div>
              <div className="grid gap-4">
                {softSkills.map((skill) => (
                  <SoftSkillCard key={skill.name} skill={skill} />
                ))}
              </div>
              {/* Highlights */}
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
          <div className="mt-16 fade-in-up">
            <div className="text-center mb-8">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">Certifications & Continuous Learning</h3>
              <p className="text-muted-foreground">Visual cards with certificate previews and details.</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {certifications.map((cert) => (
                <Card key={cert.title} className="overflow-hidden hover-scale">
                  <div className="bg-muted/30">
                    <AspectRatio ratio={cert.orientation === 'portrait' ? 3/4 : 16/9}>
                      <img
                        src={cert.image}
                        alt={`${cert.title} certificate preview`}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </AspectRatio>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-lg">{cert.title}</CardTitle>
                    <CardDescription>{cert.issuer}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">{cert.date}</Badge>
                      <Badge className="capitalize">{cert.status}</Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
