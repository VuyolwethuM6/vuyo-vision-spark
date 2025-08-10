import { Code, Database, Palette, Users, Brain, Zap } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { Badge } from '@/components/ui/badge';

const techSkills = [
  { name: 'React & TypeScript', level: 90, icon: Code },
  { name: 'Firebase & Supabase', level: 85, icon: Database },
  { name: 'BreezyHR & Zapier', level: 95, icon: Zap },
  { name: 'Power Apps & Excel', level: 80, icon: Palette },
  { name: 'WordPress & Flutter', level: 75, icon: Code },
  { name: 'System Architecture', level: 88, icon: Brain },
];

const softSkills = [
  { name: 'Leadership & Management', level: 92, icon: Users },
  { name: 'Strategic Thinking', level: 95, icon: Brain },
  { name: 'Problem Solving', level: 90, icon: Zap },
  { name: 'Communication', level: 88, icon: Users },
  { name: 'Project Management', level: 85, icon: Palette },
  { name: 'Tutoring & Mentoring', level: 93, icon: Brain },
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
    image: '/placeholder.svg',
    orientation: 'landscape' as const,
  },
];

const levelLabel = (level: number) => (level >= 90 ? 'Expert' : level >= 80 ? 'Advanced' : 'Proficient');
const levelToScore = (level: number) => Math.round(level / 20);

const SkillChip = ({ skill }: { skill: { name: string; level: number; icon: any } }) => {
  const ScoreIcon = skill.icon;
  const score = levelToScore(skill.level);
  return (
    <div className="flex items-center justify-between gap-4 p-4 rounded-xl border bg-card text-card-foreground hover-scale">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-sm">
          <ScoreIcon className="w-4 h-4 text-white" />
        </div>
        <div>
          <p className="font-medium leading-none">{skill.name}</p>
          <p className="text-xs text-muted-foreground mt-1">{levelLabel(skill.level)}</p>
        </div>
      </div>
      <div className="hidden sm:flex items-center gap-1" aria-label={`Proficiency: ${score} out of 5`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <span
            key={i}
            className={`${i < score ? 'bg-primary' : 'bg-muted'} h-1.5 w-6 rounded-full block`}
          />
        ))}
      </div>
    </div>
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
              <div className="grid sm:grid-cols-2 gap-4">
                {techSkills.map((skill) => (
                  <SkillChip key={skill.name} skill={skill} />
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
              <div className="grid sm:grid-cols-2 gap-4">
                {softSkills.map((skill) => (
                  <SkillChip key={skill.name} skill={skill} />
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
