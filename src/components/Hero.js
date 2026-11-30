import React from 'react'
import { Button } from './ui/Button'
import { ArrowRight, Github, Linkedin, Mail, Terminal } from 'lucide-react'
import { useMount } from '../lib/useMount'

export default function Hero() {
  const mounted = useMount();
  const linkedinUrl = process.env.REACT_APP_LINKEDIN_URL;
  const githubUrl = process.env.REACT_APP_GITHUB_URL || "https://github.com/thayyab1130";
  const myName = process.env.REACT_APP_MY_NAME || "Mohammed Thayyab";

  const profileSpecs = [
    { label: "role", value: "Backend Developer" },
    { label: "experience", value: "1.4 Years" },
    { label: "primary_stack", value: "Java · Spring Boot · Python" },
    { label: "databases", value: "MySQL · PostgreSQL · AWS RDS" },
    { label: "cloud", value: "AWS (Lambda, ECS, SQS, S3)" },
    { label: "location", value: "Chennai, India" },
  ];

  // Each step gets an index — the higher the index, the longer the delay
  const enter = (delayMs) => ({
    transition: `opacity 550ms cubic-bezier(0.22,1,0.36,1) ${delayMs}ms, transform 550ms cubic-bezier(0.22,1,0.36,1) ${delayMs}ms`,
    opacity: mounted ? 1 : 0,
    transform: mounted ? 'translateY(0)' : 'translateY(16px)',
    willChange: mounted ? 'auto' : 'opacity, transform',
  });

  // Profile card slides in from the right instead of up
  const enterRight = (delayMs) => ({
    transition: `opacity 600ms cubic-bezier(0.22,1,0.36,1) ${delayMs}ms, transform 600ms cubic-bezier(0.22,1,0.36,1) ${delayMs}ms`,
    opacity: mounted ? 1 : 0,
    transform: mounted ? 'translateX(0)' : 'translateX(24px)',
    willChange: mounted ? 'auto' : 'opacity, transform',
  });

  return (
    <section
      id="top"
      className="min-h-screen flex items-center relative overflow-hidden pt-24 pb-16"
    >
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-7 text-left">
            {/* Step 1 — availability badge */}
            <div style={enter(0)}>
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-secondary/80 border border-border text-xs font-mono text-muted-foreground">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Available for Backend &amp; Full-Stack Roles</span>
              </div>
            </div>

            {/* Step 2 — heading */}
            <div style={enter(100)}>
              <div className="space-y-4">
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.1] text-foreground">
                  Hi, I&apos;m{" "}
                  <span className="text-gradient">{myName}</span>.
                </h1>
                <p className="text-xl md:text-2xl text-foreground/85 font-medium leading-snug">
                  Backend Developer building scalable APIs, automation systems, and cloud-based applications.
                </p>
              </div>
            </div>

            {/* Step 3 — bio */}
            <div style={enter(200)}>
              <p className="text-base md:text-lg text-muted-foreground max-w-2xl leading-relaxed">
                1.4 years of production experience designing RESTful services, relational database schemas,
                and event-driven workflows with Java, Spring Boot, Python (FastAPI), SQL, and AWS.
              </p>
            </div>

            {/* Step 4 — CTAs */}
            <div style={enter(300)}>
              <div className="flex flex-wrap gap-3.5 items-center pt-1">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-orange-500 text-orange-500 bg-transparent hover:bg-orange-500/10 hover:text-orange-400 font-medium group"
                  asChild
                >
                  <a href="#experience">
                    View Experience
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  className="border-border bg-card/50 hover:bg-secondary text-foreground"
                  asChild
                >
                  <a href="#contact">Contact Me</a>
                </Button>

                <div className="flex items-center gap-2 pl-2">
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="p-2.5 rounded-lg border border-border/80 bg-card/50 text-muted-foreground hover:text-foreground hover:border-border transition-colors"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                  {linkedinUrl && (
                    <a
                      href={linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      className="p-2.5 rounded-lg border border-border/80 bg-card/50 text-muted-foreground hover:text-foreground hover:border-border transition-colors"
                    >
                      <Linkedin className="h-4 w-4" />
                    </a>
                  )}
                  <a
                    href="mailto:thayyab1130@gmail.com"
                    aria-label="Email"
                    className="p-2.5 rounded-lg border border-border/80 bg-card/50 text-muted-foreground hover:text-foreground hover:border-border transition-colors"
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Step 5 — profile card slides in from right */}
          <div className="lg:col-span-5" style={enterRight(180)}>
            <div className="rounded-xl bg-card/85 border border-border shadow-2xl overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-border/80 bg-secondary/40">
                <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
                  <Terminal className="h-3.5 w-3.5 text-primary" />
                  <span>developer.profile</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-border" />
                  <span className="h-2.5 w-2.5 rounded-full bg-border" />
                  <span className="h-2.5 w-2.5 rounded-full bg-border" />
                </div>
              </div>

              <div className="p-5 space-y-3 font-mono text-xs sm:text-sm">
                {profileSpecs.map((spec, i) => (
                  <div
                    key={spec.label}
                    className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 pb-2.5 border-b border-border/40 last:border-b-0 last:pb-0"
                    style={{
                      transition: `opacity 400ms ease ${220 + i * 55}ms`,
                      opacity: mounted ? 1 : 0,
                    }}
                  >
                    <span className="text-muted-foreground">{spec.label}</span>
                    <span className="text-foreground font-medium sm:text-right">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
