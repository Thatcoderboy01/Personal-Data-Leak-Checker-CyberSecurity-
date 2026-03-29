import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { api } from '@/api/client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { Shield, Bell } from 'lucide-react';

interface Summary {
  email: string;
  riskScore: number;
  maxScore: number;
  breachCount: number;
  recommendations: string[];
  timeline: { name: string; title: string; breachDate: string; dataClasses: string[] }[];
}

export function DashboardPage() {
  const [data, setData] = useState<Summary | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get<Summary>('/dashboard/summary');
        if (!cancelled) setData(res.data);
      } catch {
        toast.error('Could not load dashboard');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  async function subscribeAlerts() {
    try {
      await api.post('/alerts/subscribe');
      toast.success('You will be emailed if new breaches appear');
    } catch {
      toast.error('Could not enable alerts');
    }
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-10">
        <Skeleton className="h-10 w-64" />
        <div className="grid gap-6 md:grid-cols-2">
          <Skeleton className="h-48 rounded-xl" />
          <Skeleton className="h-48 rounded-xl" />
        </div>
      </div>
    );
  }

  if (!data) return null;

  const scoreColor =
    data.riskScore >= 70 ? 'text-emerald-500' : data.riskScore >= 40 ? 'text-amber-500' : 'text-red-500';

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground text-sm mt-1">{data.email}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" className="gap-2" onClick={() => void subscribeAlerts()}>
            <Bell className="h-4 w-4" />
            Email me for new breaches
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Security score
            </CardTitle>
            <CardDescription>Composite risk based on breach exposure and hygiene factors.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className={`text-5xl font-bold tabular-nums ${scoreColor}`}>
              {data.riskScore}
              <span className="text-lg text-muted-foreground font-normal"> / {data.maxScore}</span>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              {data.breachCount} known breach(es) linked to this email in HIBP data.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recommendations</CardTitle>
            <CardDescription>Prioritized actions to improve your posture.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="list-disc space-y-2 pl-4 text-sm text-muted-foreground">
              {data.recommendations.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Breach timeline</CardTitle>
          <CardDescription>Recent incidents affecting your address (newest first).</CardDescription>
        </CardHeader>
        <CardContent>
          {data.timeline.length === 0 ? (
            <p className="text-sm text-muted-foreground">No breaches reported for this email.</p>
          ) : (
            <ul className="space-y-4">
              {data.timeline.map((t) => (
                <li
                  key={`${t.name}-${t.breachDate}`}
                  className="border-b border-border/60 pb-4 last:border-0 last:pb-0"
                >
                  <div className="font-medium">{t.title}</div>
                  <div className="text-xs text-muted-foreground">{t.breachDate}</div>
                  <div className="mt-1 text-xs text-muted-foreground">
                    Data classes: {t.dataClasses?.join(', ') || '—'}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
