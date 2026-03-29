import { Link, Outlet } from 'react-router-dom';
import { Shield } from 'lucide-react';
import { ModeToggle } from '@/components/mode-toggle';
import { Button } from '@/components/ui/button';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { api } from '@/api/client';
import { clearCredentials } from '@/store/authSlice';
import { toast } from 'sonner';

export function Layout() {
  const dispatch = useAppDispatch();
  const token = useAppSelector((s) => s.auth.accessToken);
  const refreshToken = useAppSelector((s) => s.auth.refreshToken);
  const email = useAppSelector((s) => s.auth.email);

  async function logout() {
    try {
      await api.post('/auth/logout', { refreshToken });
    } catch {
      /* still clear local */
    }
    dispatch(clearCredentials());
    toast.success('Signed out');
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-2 font-semibold tracking-tight">
            <Shield className="h-6 w-6 text-primary" aria-hidden />
            <span>LeakGuard</span>
          </Link>
          <nav className="flex items-center gap-4 text-sm">
            <Link to="/check" className="text-muted-foreground hover:text-foreground transition-colors">
              Breach check
            </Link>
            {token ? (
              <>
                <Link to="/dashboard" className="text-muted-foreground hover:text-foreground transition-colors">
                  Dashboard
                </Link>
                <span className="hidden sm:inline text-muted-foreground text-xs truncate max-w-[160px]">
                  {email}
                </span>
                <Button variant="outline" size="sm" onClick={() => void logout()}>
                  Log out
                </Button>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost" size="sm">
                    Log in
                  </Button>
                </Link>
                <Link to="/signup">
                  <Button size="sm">Sign up</Button>
                </Link>
              </>
            )}
            <ModeToggle />
          </nav>
        </div>
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t py-6 text-center text-xs text-muted-foreground">
        Breach data via Have I Been Pwned. Never send real passwords to third parties unnecessarily.
      </footer>
    </div>
  );
}
