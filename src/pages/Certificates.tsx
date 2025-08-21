import { useState, useEffect } from 'react';
import { ArrowLeft, Calendar, Award, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import Loader from '../components/Loader';

// Import images as modules
import capacitiImg from '../assets/capaciti.jfif';
import yesAiCertImg from '../assets/yes-ai-cert.PNG';

const certificates = [
  {
    title: 'BSc Physics (Honours)',
    issuer: 'University of the Western Cape',
    status: 'Completed',
    date: '2018',
    description: 'Bachelor of Science degree in Physics with Honours, focusing on theoretical and experimental physics, mathematical modeling, and research methodologies.',
    image: '/placeholder.svg',
    orientation: 'landscape' as const,
    skills: ['Research', 'Mathematical Modeling', 'Data Analysis', 'Problem Solving'],
    verificationLink: null,
  },
  {
    title: 'Power Platform Fundamentals',
    issuer: 'Microsoft',
    status: 'In Progress',
    date: '2025',
    description: 'Comprehensive certification covering Power Apps, Power Automate, Power BI, and Power Virtual Agents for business process automation.',
    image: capacitiImg,
    orientation: 'portrait' as const,
    skills: ['Power Apps', 'Power Automate', 'Power BI', 'Business Process Automation'],
    verificationLink: null,
  },
  {
    title: 'CPC Medical Coding Certification',
    issuer: 'AAPC (American Academy of Professional Coders)',
    status: 'Completed',
    date: '2022',
    description: 'Certified Professional Coder credential demonstrating expertise in medical coding, healthcare regulations, and billing procedures.',
    image: yesAiCertImg,
    orientation: 'portrait' as const,
    skills: ['Medical Coding', 'Healthcare Regulations', 'ICD-10', 'CPT Coding'],
    verificationLink: null,
  },
  {
    title: 'Google Analytics Individual Qualification',
    issuer: 'Google',
    status: 'Completed',
    date: '2023',
    description: 'Professional certification in Google Analytics demonstrating proficiency in web analytics, data interpretation, and digital marketing insights.',
    image: '/placeholder.svg',
    orientation: 'landscape' as const,
    skills: ['Web Analytics', 'Data Interpretation', 'Digital Marketing', 'Reporting'],
    verificationLink: 'https://skillshop.credential.net/',
  },
  {
    title: 'React Developer Certification',
    issuer: 'Meta',
    status: 'Completed',
    date: '2023',
    description: 'Advanced certification in React development, covering modern React patterns, hooks, state management, and best practices.',
    image: '/placeholder.svg',
    orientation: 'landscape' as const,
    skills: ['React', 'JavaScript', 'Frontend Development', 'Component Architecture'],
    verificationLink: 'https://www.coursera.org/account/accomplishments/',
  },
  {
    title: 'AWS Cloud Practitioner',
    issuer: 'Amazon Web Services',
    status: 'In Progress',
    date: '2025',
    description: 'Foundational cloud computing certification covering AWS core services, architecture principles, and cloud best practices.',
    image: '/placeholder.svg',
    orientation: 'landscape' as const,
    skills: ['Cloud Computing', 'AWS Services', 'Architecture', 'DevOps'],
    verificationLink: null,
  },
];

const Certificates = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center gap-4">
            <Link to="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-bold">Certificates & Achievements</h1>
              <p className="text-muted-foreground">Professional certifications and educational achievements</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            <div className="glass-card p-6 rounded-xl text-center">
              <div className="text-3xl font-bold gradient-text mb-2">{certificates.length}</div>
              <div className="text-sm text-muted-foreground">Total Certificates</div>
            </div>
            <div className="glass-card p-6 rounded-xl text-center">
              <div className="text-3xl font-bold gradient-text mb-2">
                {certificates.filter(cert => cert.status === 'Completed').length}
              </div>
              <div className="text-sm text-muted-foreground">Completed</div>
            </div>
            <div className="glass-card p-6 rounded-xl text-center">
              <div className="text-3xl font-bold gradient-text mb-2">
                {certificates.filter(cert => cert.status === 'In Progress').length}
              </div>
              <div className="text-sm text-muted-foreground">In Progress</div>
            </div>
            <div className="glass-card p-6 rounded-xl text-center">
              <div className="text-3xl font-bold gradient-text mb-2">5+</div>
              <div className="text-sm text-muted-foreground">Years Learning</div>
            </div>
          </div>

          {/* Certificates Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {certificates.map((cert, index) => (
              <Card key={index} className="overflow-hidden hover-scale group">
                {/* Certificate Image */}
                <div className="bg-muted/30">
                  <AspectRatio ratio={cert.orientation === 'portrait' ? 3/4 : 16/9}>
                    <img
                      src={cert.image}
                      alt={`${cert.title} certificate`}
                      loading="lazy"
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </AspectRatio>
                </div>

                {/* Certificate Details */}
                <CardHeader>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <CardTitle className="text-lg leading-tight">{cert.title}</CardTitle>
                      <CardDescription className="mt-1">{cert.issuer}</CardDescription>
                    </div>
                    <Award className="w-5 h-5 text-primary flex-shrink-0" />
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Status and Date */}
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge variant="secondary" className="gap-1">
                      <Calendar className="w-3 h-3" />
                      {cert.date}
                    </Badge>
                    <Badge 
                      variant={cert.status === 'Completed' ? 'default' : 'outline'}
                      className="capitalize"
                    >
                      {cert.status}
                    </Badge>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {cert.description}
                  </p>

                  {/* Skills */}
                  <div className="space-y-2">
                    <h4 className="text-sm font-medium">Key Skills:</h4>
                    <div className="flex flex-wrap gap-1">
                      {cert.skills.map((skill, skillIndex) => (
                        <Badge key={skillIndex} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Verification Link */}
                  {cert.verificationLink && (
                    <Button variant="outline" size="sm" className="w-full">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Verify Certificate
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16 py-12 glass-card rounded-2xl">
            <Award className="w-12 h-12 text-primary mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-4">Continuous Learning Journey</h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              I believe in lifelong learning and staying current with industry trends. 
              These certifications represent my commitment to professional growth and excellence.
            </p>
            <Link to="/">
              <Button>
                Back to Skills
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Certificates;