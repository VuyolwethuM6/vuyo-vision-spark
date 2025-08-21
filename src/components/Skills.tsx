import { Code, Database, Palette, Users, Brain, Zap, Star } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';

// Import images as modules
import reactImg from '../assets/react.png';
import typescriptImg from '../assets/typescript.svg';
import firebaseImg from '../assets/firebase.png';
import supabaseImg from '../assets/supabase.png';
import breezyhrImg from '../assets/breezyhr.png';
import zapierImg from '../assets/zapier.svg';
import powerappsImg from '../assets/powerapps.png';
import excelImg from '../assets/excel.webp';
import wordpressImg from '../assets/wordpress.svg';
import flutterImg from '../assets/flutter.png';
import capacitiImg from '../assets/capaciti-fullstack.jfif';
import fullstackImg from '../assets/fullstack.png';
import aiFluencyImg from '../assets/ai-fluency.png';
import yesAiCertImg from '../assets/yes-ai-cert.PNG';

// Technology icons as components using imported images
const ReactIcon = () => (
  <img src={reactImg} alt="React" className="w-7 h-6" />
);

const TypeScriptIcon = () => (
  <img src={typescriptImg} alt="TypeScript" className="w-7 h-6" />
);

const FirebaseIcon = () => (
  <img src={firebaseImg} alt="Firebase" className="w-7 h-6" />
);

const SupabaseIcon = () => (
  <img src={supabaseImg} alt="Supabase" className="w-7 h-6" />
);

const BreezyIcon = () => (
<img src={breezyhrImg} alt="BreezyHR" className="w-7 h-6" />
);

const ZapierIcon = () => (
<img src={zapierImg} alt="Zapier" className="w-7 h-6" />
);

const PowerAppsIcon = () => (
<img src={powerappsImg} alt="Power Apps" className="w-7 h-6" />
);

const ExcelIcon = () => (
<img src={excelImg} alt="Excel" className="w-7 h-6" />
);

const WordPressIcon = () => (
<img src={wordpressImg} alt="WordPress" className="w-7 h-6" />
);

const FlutterIcon = () => (
<img src={flutterImg} alt="Flutter" className="w-7 h-6" />
);

// Tailwind CSS icon as an SVG component
const TailwindIcon = () => (
  <svg viewBox="0 0 24 24" className="w-7 h-6" fill="currentColor">
    <path d="M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z"/>
  </svg>
);

const PlusIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
  </svg>
);

const techSkills = [
  // Frontend Development
  { 
    name: 'React, TypeScript, & Tailwind CSS', 
    level: 5, 
    icons: [ReactIcon, TypeScriptIcon, TailwindIcon],
    description: 'Complete frontend stack with CSS styling'
  },
  
  // Backend & Database
  { 
    name: 'Firebase & Supabase', 
    level: 4, 
    icons: [FirebaseIcon, SupabaseIcon],
    description: 'Backend as a Service & Database'
  },
  
  // Business Tools & Automation
  { 
    name: 'BreezyHR & Zapier', 
    level: 5, 
    icons: [BreezyIcon, ZapierIcon],
    description: 'HR automation & workflow integrations'
  },
  { 
    name: 'Power Apps & Excel', 
    level: 4, 
    icons: [PowerAppsIcon, ExcelIcon],
    description: 'Microsoft business applications'
  },
  
  // Web & Mobile Development
  { 
    name: 'WordPress & Flutter', 
    level: 4, 
    icons: [WordPressIcon, FlutterIcon],
    description: 'Web CMS & cross-platform mobile'
  },
  
  // Architecture & Leadership
  { 
    name: 'System Architecture', 
    level: 5, 
    icons: [Brain],
    description: 'Technical leadership & system design'
  },
];

const softSkills = [
  // Leadership & Management
  { name: 'Leadership & Management', level: 5, icon: Users, description: 'Team leadership & project management' },
  { name: 'Strategic Thinking', level: 5, icon: Brain, description: 'Strategic planning & decision making' },
  
  // Communication & Collaboration
  { name: 'Communication', level: 4, icon: Users, description: 'Clear verbal & written communication' },
  { name: 'Problem Solving', level: 5, icon: Zap, description: 'Analytical thinking & troubleshooting' },
  
  // Project & Process Management
  { name: 'Project Management', level: 4, icon: Palette, description: 'Project coordination & delivery' },
  { name: 'Tutoring & Mentoring', level: 5, icon: Brain, description: 'Knowledge sharing & skill development' },
];

const certifications = [
  {
    title: 'Full Stack Development',
    issuer: 'CAPACITI',
    status: 'Completed',
    date: '2025',
    image: capacitiImg,
    orientation: 'portrait' as const,
  },
  {
    title: 'Full Stack Development',
    issuer: 'FNB App Academy',
    status: 'Completed',
    date: '2025',
    image: fullstackImg,
    orientation: 'portrait' as const,
  },
  {
    title: 'AI Explorer & Pathfinder',
    issuer: 'Youth Employment Service (YES)',
    status: 'Completed',
    date: '2025',
    image: yesAiCertImg,
    orientation: 'portrait' as const,
  },
    {
    title: 'AI Fluency',
    issuer: 'Microsoft',
    status: 'Completed',
    date: '2025',
    image: aiFluencyImg,
    orientation: 'landscape' as const,
  },  {
    title: 'CPC Medical Coding',
    issuer: 'AAPC',
    status: 'Completed',
    date: '/placeholder.svg',
    image: yesAiCertImg,
    orientation: 'landscape' as const,
  },  {
    title: 'CPC Medical Coding',
    issuer: 'AAPC',
    status: 'Completed',
    date: '2022',
    image: '/placeholder.svg',
    orientation: 'landscape' as const,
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
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br flex items-center justify-center shadow-sm">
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
                        className="h-full w-full "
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
            
            {/* View All Certificates Button */}
            <div className="text-center mt-8">
              <Link 
                to="/certificates" 
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                View All Certificates
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
