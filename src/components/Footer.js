import { Github, Linkedin, Mail } from 'lucide-react';
import React from 'react'

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const linkedinUrl = process.env.REACT_APP_LINKEDIN_URL;
  const githubUrl = process.env.REACT_APP_GITHUB_URL || "https://github.com/thayyab1130";
  const myName = process.env.REACT_APP_MY_NAME || "Mohammed Thayyab";

  const socialLinks = [
    { icon: <Github size={18} />, href: githubUrl, label: "GitHub" },
    ...(linkedinUrl ? [{ icon: <Linkedin size={18} />, href: linkedinUrl, label: "LinkedIn" }] : []),
    { icon: <Mail size={18} />, href: "mailto:thayyab1130@gmail.com", label: "Email" },
  ];

  return (
    <footer className="border-t border-border/80 py-10">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="text-center sm:text-left space-y-1">
            <p className="text-sm font-semibold text-foreground">{myName}</p>
            <p className="text-xs font-mono text-muted-foreground">
              Backend Developer · Java · Spring Boot · Python · AWS
            </p>
          </div>

          <div className="flex items-center gap-4">
            <p className="text-xs text-muted-foreground">
              © {currentYear} {myName}
            </p>
            <div className="flex gap-2">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={link.label}
                  className="p-2 rounded-lg border border-border/80 bg-card/50 text-muted-foreground hover:text-foreground hover:border-border transition-colors"
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
