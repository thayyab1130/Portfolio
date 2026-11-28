import React from 'react'
import { Button } from './ui/Button'
import { ExternalLink, Github } from 'lucide-react'
import { Card, CardContent, CardFooter, CardHeader } from './ui/card'
import { Badge } from './ui/badge';
import { Reveal } from './ui/Reveal';

export default function Projects() {
    const projects = [
    {
      title: "Genimagin",
      description: "AI-powered image generator with advanced filters and customization options.",
      image: "/images/Genimagin.jpg",
      tech: ["React", "Node.js","Express.js", "MySQL"],
      imageClassName:"px-5 bg-white",
      github: null,
      live: null,
    },
    {
      title: "AI Task Manager",
      description: "Smart task management app with AI-powered prioritization and productivity insights using machine learning.",
      image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&q=80",
      tech: ["TypeScript", "Python", "PostgreSQL", "OpenAI"],
      github: null,
      live: null,
    },
    {
      title: "Social Media Dashboard",
      description: "Analytics dashboard for managing multiple social media accounts with real-time metrics and scheduling features.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
      tech: ["Vue.js", "Firebase", "Chart.js", "Tailwind"],
      github: null,
      live: null,
    }
  ];
  return (
    <section id='projects' className='py-24 relative'>
        <div className='mx-auto px-6 container'>
            <div className='max-w-6xl mx-auto'>
                <Reveal className='mb-12 pb-6 border-b border-border/60 flex flex-col md:flex-row md:items-end md:justify-between gap-4'>
                    <div>
                        <p className='text-xs font-mono uppercase tracking-widest text-primary mb-2'>
                            03 / Projects
                        </p>
                        <h2 className='text-3xl md:text-4xl font-bold tracking-tight'>
                            Featured Projects
                        </h2>
                    </div>
                    <p className='text-muted-foreground max-w-md text-sm md:text-base'>
                        Selected personal and full-stack applications built outside of work.
                    </p>
                </Reveal>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                    {projects.map((project, index) => (
                    <Reveal key={index} delay={index * 90} className="flex">
                    <Card
                    className="glass-card border-border/50 overflow-hidden group hover-glow transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between w-full"
                    >
                        <CardHeader className="p-0">
                        <div className="relative overflow-hidden aspect-video">
                            <img
                            src={project.image}
                            alt={project.title}
                            className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 ${project?.imageClassName}`}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </div>
                        </CardHeader>
                        <CardContent className="p-6 space-y-4">
                        <h3 className="text-xl font-semibold">{project.title}</h3>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                            {project.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {project.tech.map((tech, i) => (
                            <Badge
                                key={i}
                                variant="secondary"
                                className="bg-secondary/50 hover:bg-secondary"
                            >
                                {tech}
                            </Badge>
                            ))}
                        </div>
                        </CardContent>
                        <CardFooter className="p-6 pt-0 gap-2">
                        {project.github && (
                            <Button
                                variant="outline"
                                size="sm"
                                className="flex-1 border-border hover:bg-secondary"
                                asChild
                            >
                                <a href={project.github} target="_blank" rel="noopener noreferrer">
                                <Github className="h-4 w-4 mr-2" />
                                Code
                                </a>
                            </Button>
                        )}
                        {project.live && (
                            <Button
                                size="sm"
                                className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                                asChild
                            >
                                <a href={project.live} target="_blank" rel="noopener noreferrer">
                                <ExternalLink className="h-4 w-4 mr-2" />
                                Live
                                </a>
                            </Button>
                        )}
                        
                        </CardFooter>
                    </Card>
                    </Reveal>
                    ))}
                </div>
            </div>
        </div>
    </section>
  )
}
