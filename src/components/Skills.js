import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { cn } from '../lib/utils';
import { Reveal } from './ui/Reveal';

export default function Skills() {
  const skillCategories = [
    {
      title: "Backend & APIs",
      description: "Server-side frameworks, API design, and core language fundamentals.",
      skills: [
        { name: "Java", core: true },
        { name: "Spring Boot", core: true },
        { name: "Python", core: true },
        { name: "FastAPI", core: true },
        { name: "REST APIs", core: true },
        { name: "OOP & Collections", core: false },
        { name: "Node.js", core: false },
        { name: "Express", core: false },
      ],
    },
    {
      title: "Databases & Cloud",
      description: "Relational data modeling, AWS services, and deployment pipelines.",
      skills: [
        { name: "SQL", core: true },
        { name: "MySQL", core: true },
        { name: "AWS RDS", core: true },
        { name: "AWS Lambda", core: false },
        { name: "ECS & ECR", core: false },
        { name: "S3 / SQS / SES", core: false },
        { name: "CI/CD Pipelines", core: false },
        { name: "Prisma", core: false },
      ],
    },
    {
      title: "Frontend & Tooling",
      description: "Client interfaces, version control, and API testing.",
      skills: [
        { name: "React", core: true },
        { name: "JavaScript", core: true },
        { name: "Tailwind CSS", core: false },
        { name: "HTML5 & CSS3", core: false },
        { name: "Redux", core: false },
        { name: "Git", core: true },
        { name: "Postman", core: false },
        { name: "Web Scraping", core: false },
      ],
    },
  ];

  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <Reveal className="mb-12 pb-6 border-b border-border/60 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-primary mb-2">
                04 / Skills
              </p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                Skills &amp; Technologies
              </h2>
            </div>
            <p className="text-muted-foreground max-w-md text-sm md:text-base">
              Core languages, frameworks, and cloud infrastructure I use in production.
            </p>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-6">
            {skillCategories.map((category, index) => (
              <Reveal key={index} delay={index * 80} className="flex">
              <Card
                className="glass-card border-border/80 hover:border-border transition-colors duration-200 flex flex-col justify-between w-full"
              >
                <CardHeader className="pb-4">
                  <CardTitle className="text-lg font-semibold text-foreground">
                    {category.title}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {category.description}
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, i) => (
                      <Badge
                        key={i}
                        variant="secondary"
                        className={cn(
                          "cursor-default text-xs px-3 py-1.5 font-medium border transition-all duration-150 hover:-translate-y-0.5 hover:shadow-sm",
                          skill.core
                            ? "bg-secondary/90 border-border text-foreground hover:border-primary/50"
                            : "bg-background/60 border-border/60 text-muted-foreground hover:text-foreground hover:border-border"
                        )}
                      >
                        {skill.core && (
                          <span className="h-1.5 w-1.5 rounded-full bg-primary mr-2 inline-block" />
                        )}
                        {skill.name}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
