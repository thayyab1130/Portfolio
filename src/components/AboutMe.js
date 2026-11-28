import { Code2, Database, Rocket } from 'lucide-react';
import React from 'react'
import { Reveal } from './ui/Reveal';

export default function AboutMe() {
  const pillars = [
    {
      icon: <Code2 className="h-5 w-5 text-primary" />,
      title: "Predictable, Maintainable Code",
      description:
        "Strong grounding in OOP, the Collections Framework, and explicit error handling so services stay easy to reason about and extend.",
    },
    {
      icon: <Database className="h-5 w-5 text-primary" />,
      title: "Data-First System Design",
      description:
        "Designing clean relational schemas, well-structured REST endpoints, and reliable database integrations before scaling up.",
    },
    {
      icon: <Rocket className="h-5 w-5 text-primary" />,
      title: "End-to-End Ownership",
      description:
        "From local development and CI/CD pipelines to multi-environment cloud deployments, I care about how software runs in production.",
    },
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <Reveal className="mb-12 pb-6 border-b border-border/60 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-primary mb-2">
                01 / About
              </p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                How I Work
              </h2>
            </div>
            <p className="text-muted-foreground max-w-md text-sm md:text-base">
              Turning complex workflows into reliable, maintainable backend systems.
            </p>
          </Reveal>

          <div className="space-y-12">
            <Reveal delay={80} className="max-w-3xl space-y-5 text-base md:text-lg text-muted-foreground leading-relaxed">
              <p>
                I like understanding how a system behaves end to end—from how data is modeled in the database
                to how services communicate and recover when something fails. Rather than over-engineering, I
                focus on writing straightforward code that holds up under real production traffic.
              </p>
              <p>
                Most of my work centers on automating manual processes, replacing brittle third-party
                dependencies with custom solutions, and setting up clean deployment workflows so teams can ship
                with confidence.
              </p>
            </Reveal>

            <div className="grid md:grid-cols-3 gap-8 pt-4">
              {pillars.map((pillar, index) => (
                <Reveal
                  key={pillar.title}
                  delay={index * 80}
                  className="pt-5 border-t border-border/60 space-y-2.5"
                >
                  <div className="flex items-center gap-2.5">
                    {pillar.icon}
                    <h3 className="text-base font-semibold text-foreground">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {pillar.description}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
