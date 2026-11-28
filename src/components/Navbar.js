import React, { useEffect, useState } from 'react'
import { Menu, X } from "lucide-react";
import { Button } from "./ui/Button";
import { toast } from 'react-toastify';
import { useActiveSection } from '../lib/useActiveSection';

const SECTION_IDS = ['about', 'experience', 'projects', 'skills', 'contact'];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);

  const myName = process.env.REACT_APP_MY_NAME || "Mohammed Thayyab";
  const baseUrl = process.env.REACT_APP_BASE_URL;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about", id: "about" },
    { name: "Experience", href: "#experience", id: "experience" },
    { name: "Projects", href: "#projects", id: "projects" },
    { name: "Skills", href: "#skills", id: "skills" },
    { name: "Contact", href: "#contact", id: "contact" },
  ];

  const openResume = () => {
    const resumeUrl = `${baseUrl}/resume/Mohammed_thayyab_resume_full.pdf`;
    try {
      window.open(resumeUrl, "_blank", "noopener,noreferrer");
    } catch (error) {
      console.error("Failed to open resume:", error);
      toast.error("Failed to open resume. Please try again later.");
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || isMobileMenuOpen
          ? "bg-background/85 backdrop-blur-md border-b border-border/80"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <a
            href="#top"
            className="text-lg font-bold tracking-tight text-foreground hover:text-primary transition-colors duration-200"
          >
            {myName}
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className="relative text-sm transition-colors duration-200 group"
                  style={{
                    color: isActive
                      ? 'hsl(var(--foreground))'
                      : 'hsl(var(--muted-foreground))',
                  }}
                >
                  {link.name}
                  {/* Animated underline indicator */}
                  <span
                    className="absolute -bottom-1 left-0 h-px bg-primary transition-all duration-300"
                    style={{ width: isActive ? '100%' : '0%' }}
                  />
                </a>
              );
            })}
            <Button
              variant="outline"
              size="sm"
              className="border-border bg-card/60 hover:bg-secondary text-foreground font-medium"
              onClick={openResume}
            >
              Resume
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label="Toggle navigation menu"
            className="md:hidden text-foreground p-1"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 pt-2 border-t border-border/60 space-y-3 animate-fade-in">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className="block py-1 text-sm transition-colors duration-200"
                  style={{
                    color: isActive
                      ? 'hsl(var(--foreground))'
                      : 'hsl(var(--muted-foreground))',
                  }}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {isActive && (
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary mr-2 mb-0.5" />
                  )}
                  {link.name}
                </a>
              );
            })}
            <Button
              variant="outline"
              className="w-full border-border bg-card/60 hover:bg-secondary text-foreground"
              onClick={openResume}
            >
              Resume
            </Button>
          </div>
        )}
      </div>
    </nav>
  )
}
