import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, MessageSquare, Sparkles, Shield, Zap, Users } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* Navigation Header */}
      <nav className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <MessageSquare className="h-8 w-8 text-primary" />
            <span className="font-bold text-xl">AI Chatbot</span>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" asChild>
              <Link href="#features">Features</Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link href="#about">Über uns</Link>
            </Button>
            <Button asChild>
              <Link href="/chat">
                Chat starten
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center rounded-full border px-4 py-2 text-sm mb-6">
            <Sparkles className="mr-2 h-4 w-4 text-primary" />
            Powered by modernster KI-Technologie
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Dein intelligenter
            <span className="text-primary block md:inline"> AI Assistent</span>
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Erlebe natürliche Gespräche mit fortschrittlicher künstlicher Intelligenz. 
            Schnell, sicher und immer für dich da.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="text-lg px-8 py-6" asChild>
              <Link href="/chat">
                <MessageSquare className="mr-2 h-5 w-5" />
                Jetzt chatten
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-6" asChild>
              <Link href="#demo">
                Demo ansehen
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Warum unser AI Chatbot?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Modernste Technologie trifft auf benutzerfreundliches Design
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <FeatureCard 
            icon={<Sparkles className="h-12 w-12 text-primary" />}
            title="KI-powered Gespräche"
            description="Nutze die neuesten AI-Modelle für natürliche und intelligente Unterhaltungen"
            features={["GPT-4 Integration", "Kontextbewusstsein", "Mehrsprachig"]}
          />
          <FeatureCard 
            icon={<Shield className="h-12 w-12 text-primary" />}
            title="Sicher & Privat"
            description="Deine Daten bleiben geschützt mit modernsten Sicherheitsstandards"
            features={["End-to-End Verschlüsselung", "DSGVO konform", "Keine Datenweitergabe"]}
          />
          <FeatureCard 
            icon={<Zap className="h-12 w-12 text-primary" />}
            title="Blitzschnell"
            description="Sofortige Antworten dank optimierter Infrastruktur"
            features={["Real-time Streaming", "99.9% Uptime", "Global verfügbar"]}
          />
        </div>
      </section>

      {/* Demo/Preview Section */}
      <section id="demo" className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-8">Sieh es in Aktion</h2>
            <div className="bg-background rounded-xl border shadow-lg p-8">
              <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <MessageSquare className="h-16 w-16 text-primary mx-auto mb-4" />
                  <p className="text-lg font-medium mb-2">Interactive Chat Demo</p>
                  <Button asChild>
                    <Link href="/chat">Demo starten</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">
            Bereit für intelligente Gespräche?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Starte noch heute dein erstes Gespräch mit unserem AI Chatbot
          </p>
          <Button size="lg" className="text-lg px-8 py-6" asChild>
            <Link href="/chat">
              <MessageSquare className="mr-2 h-5 w-5" />
              Kostenlos starten
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-muted/20">
        <div className="container mx-auto px-4 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <MessageSquare className="h-8 w-8 text-primary" />
                <span className="font-bold text-xl">AI Chatbot</span>
              </div>
              <p className="text-muted-foreground mb-4">
                Die Zukunft der Kommunikation - intelligent, sicher, immer verfügbar.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Produkt</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link href="/chat" className="hover:text-primary">Chat</Link></li>
                <li><Link href="#features" className="hover:text-primary">Features</Link></li>
                <li><Link href="/api-docs" className="hover:text-primary">API</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Unternehmen</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link href="/about" className="hover:text-primary">Über uns</Link></li>
                <li><Link href="/contact" className="hover:text-primary">Kontakt</Link></li>
                <li><Link href="/privacy" className="hover:text-primary">Datenschutz</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 AI Chatbot. Powered by Convex & Next.js</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ 
  icon, 
  title, 
  description, 
  features 
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
}) {
  return (
    <div className="text-center p-8 rounded-xl border bg-card hover:shadow-lg transition-shadow">
      <div className="flex justify-center mb-6">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-3">{title}</h3>
      <p className="text-muted-foreground mb-6 leading-relaxed">{description}</p>
      <ul className="space-y-2 text-sm">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center justify-center">
            <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2" />
            {feature}
          </li>
        ))}
      </ul>
    </div>
  );
}