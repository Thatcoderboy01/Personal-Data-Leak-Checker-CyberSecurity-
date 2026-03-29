import { Link } from 'react-router-dom';
import { ArrowRight, Lock, Radar, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
      <div className="mx-auto max-w-3xl text-center animate-fade-in">
        <p className="mb-4 inline-flex items-center rounded-full border bg-secondary/50 px-3 py-1 text-xs font-medium text-muted-foreground">
          <Sparkles className="mr-1 h-3.5 w-3.5" />
          Security posture for your digital identity
        </p>
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl bg-gradient-to-br from-foreground to-muted-foreground bg-clip-text text-transparent">
          Know if your data has leaked
        </h1>
        <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
          Correlate your email against known breaches, quantify risk with a clear score, and get actionable
          recommendations—without storing passwords on our servers.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link to="/check">
            <Button size="lg" className="gap-2">
              Check an email <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link to="/signup">
            <Button size="lg" variant="outline">
              Create account
            </Button>
          </Link>
        </div>
      </div>

      <div className="mt-24 grid gap-6 md:grid-cols-3">
        <Card className="border-border/60 bg-card/50 backdrop-blur">
          <CardHeader>
            <Radar className="h-8 w-8 text-primary mb-2" />
            <CardTitle className="text-lg">Breach intelligence</CardTitle>
            <CardDescription>
              Have I Been Pwned integration with Redis-backed caching to reduce API load and protect quotas.
            </CardDescription>
          </CardHeader>
        </Card>
        <Card className="border-border/60 bg-card/50 backdrop-blur">
          <CardHeader>
            <Lock className="h-8 w-8 text-primary mb-2" />
            <CardTitle className="text-lg">Auth you can trust</CardTitle>
            <CardDescription>
              JWT access tokens, rotating refresh sessions in Redis, and bcrypt-hashed credentials.
            </CardDescription>
          </CardHeader>
        </Card>
        <Card className="border-border/60 bg-card/50 backdrop-blur">
          <CardHeader>
            <Sparkles className="h-8 w-8 text-primary mb-2" />
            <CardTitle className="text-lg">Risk scoring</CardTitle>
            <CardDescription>
              Composite score from breach exposure, password entropy hints, and security hygiene factors.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
}
