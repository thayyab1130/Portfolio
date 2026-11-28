import { Mail, MapPin, Send } from 'lucide-react';
import React, { useState } from 'react'
import { Card, CardContent } from './ui/card';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Button } from './ui/Button';
import emailjs from '@emailjs/browser';
import { toast } from 'react-toastify';
import { Reveal } from './ui/Reveal';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const contactInfo = [
    {
      icon: <Mail className="h-5 w-5" />,
      label: "Email",
      value: "thayyab1130@gmail.com",
      href: "mailto:thayyab1130@gmail.com",
    },
    {
      icon: <MapPin className="h-5 w-5" />,
      label: "Location",
      value: "Chennai, Tamil Nadu, India",
      href: null,
    },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    const serviceId = "service_asgf98q";
    const templateId = "template_5ltiieq";
    const publicKey = "Rd0ThW3oRfq6F11_d";

    const templateParams = {
      name: name,
      email: email,
      subject: subject,
      message: message,
    };

    emailjs.send(serviceId, templateId, templateParams, publicKey)
      .then((response) => {
        console.log('Email sent successfully:', response);
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
        toast.success('Email sent successfully');
      })
      .catch((error) => {
        toast.error('Error sending email');
        console.error('Error sending email:', error);
      });
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <Reveal className="mb-12 pb-6 border-b border-border/60 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-primary mb-2">
                05 / Contact
              </p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                Get In Touch
              </h2>
            </div>
            <p className="text-muted-foreground max-w-md text-sm md:text-base">
              Open to backend engineering roles, freelance projects, or technical discussions.
            </p>
          </Reveal>

          <div className="grid md:grid-cols-12 gap-8 lg:gap-12">
            <Reveal delay={60} className="md:col-span-5 space-y-6">
              <div className="space-y-4">
                {contactInfo.map((info, index) => {
                  const content = (
                    <div className="flex items-center gap-4 group">
                      <div className="p-2.5 bg-secondary/80 border border-border rounded-lg text-primary group-hover:border-primary/40 transition-colors">
                        {info.icon}
                      </div>
                      <div>
                        <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                          {info.label}
                        </p>
                        <p className="font-medium text-foreground">{info.value}</p>
                      </div>
                    </div>
                  );

                  return (
                    <Card
                      key={index}
                      className="glass-card border-border/80 hover:border-border transition-colors duration-200"
                    >
                      <CardContent className="p-5">
                        {info.href ? (
                          <a href={info.href} className="block">
                            {content}
                          </a>
                        ) : (
                          content
                        )}
                      </CardContent>
                    </Card>
                  );
                })}
              </div>

              <div className="rounded-xl bg-card/70 border border-border/80 p-6 space-y-3">
                <h3 className="text-base font-semibold text-foreground">
                  Let&apos;s Connect
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Looking for a backend developer experienced in Java, Spring Boot, Python (FastAPI),
                  and AWS? Send a message using the form or reach out directly via email.
                </p>
              </div>
            </Reveal>

            <Reveal delay={140} className="md:col-span-7">
              <Card className="glass-card border-border/80">
                <CardContent className="p-6 md:p-8">
                  <form className="space-y-5" onSubmit={handleSubmit}>
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <label htmlFor="name" className="text-sm font-medium text-foreground">
                          Name
                        </label>
                        <Input
                          id="name"
                          placeholder="Your name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="bg-background/60 border-border"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-medium text-foreground">
                          Email
                        </label>
                        <Input
                          id="email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="your.email@example.com"
                          className="bg-background/60 border-border"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="subject" className="text-sm font-medium text-foreground">
                        Subject
                      </label>
                      <Input
                        id="subject"
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="What's this about?"
                        className="bg-background/60 border-border"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="message" className="text-sm font-medium text-foreground">
                        Message
                      </label>
                      <Textarea
                        id="message"
                        placeholder="Your message..."
                        rows={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="bg-background/60 border-border resize-none"
                        required
                      />
                    </div>

                    <Button
                      type="submit"
                      variant="outline"
                      className="w-full border-orange-500 text-orange-500 bg-transparent hover:bg-orange-500/10 hover:text-orange-400 font-medium group"
                      size="lg"
                    >
                      Send Message
                      <Send className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
