import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { z } from 'zod';
import { api } from '@/api/client';
import { useAppDispatch } from '@/store/hooks';
import { setCredentials, setEmail } from '@/store/authSlice';
import { otpSchema } from '@/schemas/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const formSchema = otpSchema.extend({
  email: z.string().email(),
});
type Form = z.infer<typeof formSchema>;

export function VerifyOtpPage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const location = useLocation();
  const emailFromState = (location.state as { email?: string })?.email;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Form>({
    resolver: zodResolver(formSchema),
    defaultValues: { email: emailFromState ?? '' },
  });

  if (!emailFromState) {
    return (
      <div className="mx-auto max-w-md px-4 py-16 text-center">
        <p className="text-muted-foreground mb-4">Start from sign up to receive a code.</p>
        <Link to="/signup" className="text-primary underline">
          Go to sign up
        </Link>
      </div>
    );
  }

  async function onSubmit(data: Form) {
    try {
      const { data: tokens } = await api.post<{ accessToken: string; refreshToken: string }>(
        '/auth/verify-otp',
        { email: data.email, code: data.code }
      );
      dispatch(
        setCredentials({
          accessToken: tokens.accessToken,
          refreshToken: tokens.refreshToken,
          email: data.email,
        })
      );
      dispatch(setEmail(data.email));
      toast.success('Email verified');
      navigate('/dashboard', { replace: true });
    } catch {
      toast.error('Invalid or expired code');
    }
  }

  return (
    <div className="mx-auto flex min-h-[calc(100vh-8rem)] max-w-md items-center px-4 py-12">
      <Card className="w-full border-border/60 shadow-lg">
        <CardHeader>
          <CardTitle>Enter verification code</CardTitle>
          <CardDescription>We sent a 6-digit code to {emailFromState}</CardDescription>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-4"
          >
            <input type="hidden" {...register('email')} />
            <div className="space-y-2">
              <Label htmlFor="code">Code</Label>
              <Input
                id="code"
                inputMode="numeric"
                autoComplete="one-time-code"
                placeholder="000000"
                maxLength={6}
                {...register('code')}
              />
              {errors.code && <p className="text-xs text-destructive">{errors.code.message}</p>}
            </div>
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? 'Verifying…' : 'Verify'}
            </Button>
            <Button
              type="button"
              variant="outline"
              className="w-full"
              onClick={async () => {
                try {
                  await api.post('/auth/resend-otp', { email: emailFromState });
                  toast.success('Code resent');
                } catch {
                  toast.error('Could not resend');
                }
              }}
            >
              Resend code
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
