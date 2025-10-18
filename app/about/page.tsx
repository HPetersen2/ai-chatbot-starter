import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';
import { MessageSquare, Users, Target, Lightbulb, Shield } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center space-x-2">
            <MessageSquare className="h-8 w-8 text-primary" />
            <span className="font-bold text-xl">AI Chatbot</span>
          </Link>
          <div className="flex gap-4">
            <Button variant="ghost" asChild>
              <Link href="/">Home</Link>
            </Button>
            <Button asChild>
              <Link href="/chat">Chat starten</Link>
            </Button>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-20 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Über uns</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Wir entwickeln die Zukunft der Kommunikation durch intelligente AI-Technologie
          </p>
        </div>

        {/* Mission */}
        <Card className="mb-12">
          <CardContent className="p-8">
            <div className="flex items-center mb-6">
              <Target className="h-8 w-8 text-primary mr-4" />
              <h2 className="text-2xl font-bold">Unsere Mission</h2>
            </div>
            <p className="text-lg leading-relaxed">
              Wir machen künstliche Intelligenz für jeden zugänglich und nutzerfreundlich. 
              Unser AI Chatbot soll nicht nur Fragen beantworten, sondern echte Gespräche 
              führen und dabei höchste Standards für Sicherheit und Datenschutz einhalten.
            </p>
          </CardContent>
        </Card>

        {/* Technology Stack */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-8 text-center">Technologie</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <TechCard 
              title="Frontend"
              technologies={[
                "Next.js 14 (App Router)",
                "React 18",
                "TypeScript",
                "Tailwind CSS",
                "Shadcn/ui Components"
              ]}
            />
            <TechCard 
              title="Backend & AI"
              technologies={[
                "Convex Database",
                "Vercel AI SDK",
                "OpenAI GPT-4",
                "Real-time Streaming",
                "OIDC Authentication"
              ]}
            />
          </div>
        </div>

        {/* Values */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-8 text-center">Unsere Werte</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <ValueCard 
              icon={<Shield className="h-8 w-8 text-primary" />}
              title="Sicherheit"
              description="Deine Privatsphäre und Datensicherheit stehen an erster Stelle"
            />
            <ValueCard 
              icon={<Users className="h-8 w-8 text-primary" />}
              title="Benutzerfreundlichkeit"
              description="Intuitive Bedienung für alle Nutzer, unabhängig vom technischen Hintergrund"
            />
            <ValueCard 
              icon={<Lightbulb className="h-8 w-8 text-primary" />}
              title="Innovation"
              description="Kontinuierliche Weiterentwicklung und Integration neuester AI-Technologien"
            />
          </div>
        </div>

        {/* CTA */}
        <div className="text-center bg-muted rounded-xl p-8">
          <h2 className="text-2xl font-bold mb-4">Bereit für ein Gespräch?</h2>
          <p className="text-muted-foreground mb-6">
            Teste unseren AI Chatbot und erlebe die Zukunft der Kommunikation
          </p>
          <Button size="lg" asChild>
            <Link href="/chat">
              <MessageSquare className="mr-2 h-5 w-5" />
              Jetzt ausprobieren
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

function TechCard({ title, technologies }: {
  title: string;
  technologies: string[];
}) {
  return (
    <Card>
      <CardContent className="p-6">
        <h3 className="text-xl font-semibold mb-4">{title}</h3>
        <ul className="space-y-2">
          {technologies.map((tech, index) => (
            <li key={index} className="flex items-center">
              <div className="w-2 h-2 bg-primary rounded-full mr-3" />
              {tech}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

function ValueCard({ icon, title, description }: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <Card className="text-center">
      <CardContent className="p-6">
        <div className="flex justify-center mb-4">
          {icon}
        </div>
        <h3 className="text-xl font-semibold mb-3">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
      </CardContent>
    </Card>
  );
}