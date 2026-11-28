import React from 'react'
import { Briefcase, Building2, Calendar, ChevronRight, FolderGit2, MapPin } from 'lucide-react'
import { Badge } from './ui/badge'
import { Reveal } from './ui/Reveal'

export default function Experience() {
  const experiences = [
    {
      role: "Full-Stack Developer",
      company: "Smiligence",
      location: "Madurai",
      period: "Jan 2025 - Apr 2026",
      highlights: [
        "Developed and maintained backend systems for real-world applications involving lead management, automation, and AI workflows.",
        "Built and optimized REST APIs and backend services using Python (FastAPI).",
        "Integrated multiple AWS services for scalable and event-driven architecture.",
        "Contributed to system design, performance improvements, and cloud deployment.",
      ],
      projects: [
        {
          title: "AI-Powered Lead Intelligence & Outreach Platform (IntoLeads)",
          points: [
            "Built a lead generation and qualification platform with automated workflows and AI integration.",
            "Optimized lead scouting process by replacing external APIs with custom web scraping, reducing dependency and cost.",
            "Integrated Apollo.io API to import targeted leads based on filters like industry, region, and company size.",
            "Developed an automated meeting analysis system: captured transcripts, processed data using AI, and generated lead scores and recommended next actions.",
            "Managed lead lifecycle with dynamic status updates based on interactions.",
            "Contributed to infrastructure improvements: migrated from single environment to multi-environment setup (sandbox, MVP, production), separated database into AWS RDS, and built CI/CD pipelines for backend services.",
          ],
          tech: [
            "Python",
            "FastAPI",
            "Apollo.io API",
            "Web Scraping",
            "AI Workflows",
            "AWS Lambda",
            "S3",
            "SES",
            "RDS",
            "SQS",
            "ECS",
            "ECR",
            "CI/CD",
          ],
        },
        {
          title: "AI-Based Job Portal & Interview Automation System",
          points: [
            "Updated job portal features including job posting workflows.",
            "Built resume parsing functionality to extract candidate data and auto-fill profiles.",
            "Implemented AI-based mock interview system using resume and job description.",
            "Automated interview scheduling and meeting handling workflows.",
            "Improved user experience by optimizing form handling and login flows.",
          ],
          tech: [
            "Python",
            "FastAPI",
            "Resume Parsing",
            "AI Mock Interviews",
            "Workflow Automation",
          ],
        },
      ],
    },
  ];

  return (
    <section id="experience" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <Reveal className="mb-12 pb-6 border-b border-border/60 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-primary mb-2">
                02 / Experience
              </p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                Work Experience
              </h2>
            </div>
            <p className="text-muted-foreground max-w-md text-sm md:text-base">
              Building scalable backend systems, event-driven cloud architectures, and AI-powered workflows.
            </p>
          </Reveal>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div key={index} className="space-y-8">
                {/* Role Header */}
                <Reveal delay={60}>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6 border-b border-border/50">
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-secondary/80 border border-border rounded-lg">
                          <Briefcase className="h-5 w-5 text-primary" />
                        </div>
                        <h3 className="text-2xl font-bold tracking-tight text-foreground">
                          {exp.role}
                        </h3>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-muted-foreground pl-1">
                        <span className="inline-flex items-center gap-1.5 text-foreground/90 font-medium">
                          <Building2 className="h-4 w-4 text-primary" />
                          {exp.company}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <Badge
                      variant="secondary"
                      className="w-fit bg-secondary/80 text-foreground/90 border border-border px-3.5 py-1.5 text-xs font-mono inline-flex items-center gap-2"
                    >
                      <Calendar className="h-3.5 w-3.5 text-primary" />
                      {exp.period}
                    </Badge>
                  </div>

                  {/* Role Highlights */}
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 pt-6">
                    {exp.highlights.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm md:text-base text-muted-foreground leading-relaxed"
                      >
                        <ChevronRight className="h-4 w-4 text-primary shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>

                {/* Key Projects */}
                <div className="space-y-5 pt-2">
                  <Reveal className="flex items-center gap-2.5">
                    <FolderGit2 className="h-4 w-4 text-primary" />
                    <h4 className="text-sm font-mono uppercase tracking-wider text-muted-foreground">
                      Key Projects
                    </h4>
                  </Reveal>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {exp.projects.map((project, pIndex) => (
                      <Reveal
                        key={pIndex}
                        delay={pIndex * 100}
                        className="flex"
                      >
                        <div className="group rounded-xl bg-card/70 border border-border/80 hover:border-primary/40 hover-glow transition-all duration-300 p-6 flex flex-col justify-between space-y-5 w-full">
                          <div className="space-y-4">
                            <div className="flex items-baseline gap-2.5">
                              <span className="font-mono text-xs font-semibold text-primary">
                                0{pIndex + 1}.
                              </span>
                              <h5 className="text-lg font-semibold text-foreground leading-snug group-hover:text-primary transition-colors">
                                {project.title}
                              </h5>
                            </div>

                            <ul className="space-y-2.5">
                              {project.points.map((point, ptIndex) => (
                                <li
                                  key={ptIndex}
                                  className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed"
                                >
                                  <span className="h-1.5 w-1.5 rounded-full bg-primary/80 shrink-0 mt-2" />
                                  <span>{point}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="flex flex-wrap gap-2 pt-4 border-t border-border/50">
                            {project.tech.map((tech, tIndex) => (
                              <Badge
                                key={tIndex}
                                variant="secondary"
                                className="bg-secondary/70 border border-border/60 text-foreground/85 hover:bg-secondary text-xs font-normal"
                              >
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </Reveal>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
