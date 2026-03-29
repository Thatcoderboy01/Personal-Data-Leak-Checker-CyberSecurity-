import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { api } from '@/api/client';
import { breachCheckSchema } from '@/schemas/auth';
import type { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

type BreachForm = z.infer<typeof breachCheckSchema>;

interface BreachRow {
  name: string;
  title: string;
  breachDate: string;
  dataClasses: string[];
  description: string;
}

interface CheckResult {
  email: string;
  breachCount: number;
  breaches: BreachRow[];
  source: string;
  fromCache: boolean;
}

interface StrengthResult {
  score: number;
  maxScore: number;
  label: string;
  entropyBits: number;
  suggestions: string[];
}

export function BreachCheckerPage() {
  const [checkResult, setCheckResult] = useState<CheckResult | null>(null);
  const [checking, setChecking] = useState(false);
  const [pw, setPw] = useState('');
  const [strength, setStrength] = useState<StrengthResult | null>(null);
  const [strengthLoading, setStrengthLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BreachForm>({ resolver: zodResolver(breachCheckSchema) });

  useEffect(() => {
    if (!pw) {
      setStrength(null);
      return;
    }
    const id = window.setTimeout(() => {
      setStrengthLoading(true);
      void api
        .post<StrengthResult>('/security/password-strength', { password: pw })
        .then((res) => setStrength(res.data))
        .catch(() => setStrength(null))
        .finally(() => setStrengthLoading(false));
    }, 350);
    return () => window.clearTimeout(id);
  }, [pw]);

  async function onCheck(data: BreachForm) {
    setChecking(true);
    setCheckResult(null);
    try {
      const res = await api.get<CheckResult>('/breach/check', {
        params: { email: data.email },
      });
      setCheckResult(res.data);
      if (res.data.breachCount === 0) {
        toast.success('No breaches found for this email');
      } else {
        toast.message(`${res.data.breachCount} breach record(s) found`);
      }
    } catch {
      toast.error('Lookup failed — try again later');
    } finally {
      setChecking(false);
    }
  }

  const meterPct = strength ? Math.round((strength.score / strength.maxScore) * 100) : 0;

  return (
    <div className="mx-auto max-w-4xl space-y-10 px-4 py-10">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Email breach checker</h1>
        <p className="mt-2 text-muted-foreground text-sm max-w-2xl">
          Queries Have I Been Pwned (with server-side caching). Authenticated requests also persist history to your
          account.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Check email</CardTitle>
            <CardDescription>We never log raw passwords for breach lookups—only the email address.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onCheck)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="you@company.com" {...register('email')} />
                {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
              </div>
              <Button type="submit" disabled={checking}>
                {checking ? 'Checking…' : 'Check breaches'}
              </Button>
            </form>

            {checkResult && (
              <div className="mt-6 space-y-3 text-sm">
                <p className="text-muted-foreground">
                  Source: {checkResult.source}
                  {checkResult.fromCache ? ' (cached)' : ''}
                </p>
                {checkResult.breaches.length === 0 ? (
                  <p className="text-emerald-600 dark:text-emerald-400 font-medium">No pwnage found.</p>
                ) : (
                  <ul className="max-h-64 space-y-3 overflow-y-auto pr-1">
                    {checkResult.breaches.map((b) => (
                      <li key={b.name} className="rounded-lg border bg-secondary/30 p-3">
                        <div className="font-medium">{b.title}</div>
                        <div className="text-xs text-muted-foreground">{b.breachDate}</div>
                        <div className="text-xs mt-1">Exposed: {b.dataClasses?.join(', ') || '—'}</div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Password strength</CardTitle>
            <CardDescription>
              Client-side style analyzer; optional password is sent over TLS to our API for entropy scoring only (not
              stored).
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="pw">Sample password (optional)</Label>
              <Input
                id="pw"
                type="password"
                autoComplete="new-password"
                value={pw}
                onChange={(e) => setPw(e.target.value)}
                placeholder="Type to analyze…"
              />
            </div>
            {strengthLoading && <Skeleton className="h-24 w-full" />}
            {!strengthLoading && strength && (
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="capitalize font-medium">{strength.label}</span>
                  <span className="text-muted-foreground">{strength.score}/{strength.maxScore}</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                  <div
                    className="h-full bg-primary transition-all duration-300"
                    style={{ width: `${meterPct}%` }}
                  />
                </div>
                <p className="text-xs text-muted-foreground">~{strength.entropyBits} bits (estimate)</p>
                <ul className="text-xs text-muted-foreground list-disc pl-4 space-y-1">
                  {strength.suggestions.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
