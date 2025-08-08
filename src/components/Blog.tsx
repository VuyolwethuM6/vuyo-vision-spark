import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const posts = [
  {
    title: 'Designing Efficient Recruitment Systems',
    excerpt: 'A practical guide to automating talent pipelines with BreezyHR and Zapier while maintaining data integrity and great candidate experience.',
    date: '2025-06-12',
    tags: ['Automation', 'BreezyHR', 'Zapier'],
    readingTime: '6 min read',
  },
  {
    title: 'From Physics to Product: Translating Analytical Thinking into Software',
    excerpt: 'Lessons learned bringing a scientific mindset into full‑stack development, system architecture, and process design.',
    date: '2025-05-20',
    tags: ['Career', 'Mindset', 'Architecture'],
    readingTime: '5 min read',
  },
  {
    title: 'Practical Power Apps Patterns for Operations Teams',
    excerpt: 'Reusable components and patterns for building internal tools that teams actually love using.',
    date: '2025-04-08',
    tags: ['Power Apps', 'Internal Tools'],
    readingTime: '7 min read',
  },
];

const Blog = () => {
  return (
    <section id="blog" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 fade-in-up">
            <div className="inline-flex items-center space-x-2 glass-card px-4 py-2 rounded-full mb-6">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="text-sm font-medium text-muted-foreground">Articles & Insights</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Latest <span className="gradient-text">Blog Posts</span></h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Thoughts on systems, automation, and building purposeful products.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 fade-in-up">
            {posts.map((post) => (
              <article key={post.title} className="hover-scale">
                <Card className="h-full">
                  <CardHeader>
                    <CardTitle className="text-xl">{post.title}</CardTitle>
                    <CardDescription>
                      <time dateTime={post.date} className="text-xs mr-2">
                        {new Date(post.date).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                      </time>
                      <span className="text-xs text-muted-foreground">• {post.readingTime}</span>
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">{post.excerpt}</p>
                    <div className="flex flex-wrap gap-2">
                      {post.tags.map((tag) => (
                        <Badge key={tag} variant="secondary">{tag}</Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blog;
