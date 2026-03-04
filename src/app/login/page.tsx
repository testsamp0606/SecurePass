'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithPopup, 
  GoogleAuthProvider 
} from 'firebase/auth';
import { useAuth, useUser } from '@/firebase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Shield, Loader2, LogIn, UserPlus, KeyRound, ArrowLeft, Info } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription } from '@/components/ui/alert';

type AuthMode = 'signin' | 'signup' | 'forgot';

export default function LoginPage() {
  const [mode, setMode] = useState<AuthMode>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  
  const auth = useAuth();
  const { user, loading: authLoading } = useUser();
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    if (user && !authLoading) {
      router.push('/');
    }
  }, [user, authLoading, router]);

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);
    try {
      if (!auth) {
        // PROTOTYPE MODE: Simulate login if Firebase isn't configured
        const mockUser = { 
          uid: 'mock-admin', 
          email: email, 
          displayName: email.split('@')[0],
          photoURL: `https://picsum.photos/seed/${email}/128/128`
        };
        localStorage.setItem('secure_pass_mock_user', JSON.stringify(mockUser));
        toast({ title: 'Prototype Mode', description: 'Firebase keys missing. Logged in with simulated session.' });
        window.location.reload();
        return;
      }

      if (mode === 'signup' && !agreedToTerms) {
        toast({ title: 'Agreement Required', description: 'Please agree to the Terms and Privacy Policy.', variant: 'destructive' });
        setLoading(false);
        return;
      }
      
      if (mode === 'signin') {
        await signInWithEmailAndPassword(auth, email, password);
        toast({ title: 'Welcome back!', description: 'Successfully logged in.' });
      } else if (mode === 'signup') {
        if (password !== confirmPassword) {
          throw new Error('Passwords do not match');
        }
        await createUserWithEmailAndPassword(auth, email, password);
        toast({ title: 'Account created!', description: 'Welcome to Secure Pass.' });
      } else if (mode === 'forgot') {
        await sendPasswordResetEmail(auth, email);
        toast({ title: 'Email sent', description: 'Check your inbox for password reset instructions.' });
        setMode('signin');
      }
    } catch (error: any) {
      toast({ 
        title: 'Authentication failed', 
        description: error.message || 'An unexpected error occurred',
        variant: 'destructive' 
      });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    if (!auth) {
        // Simulate Google login in prototype mode
        const mockUser = { 
            uid: 'mock-admin', 
            email: 'google-user@example.com', 
            displayName: 'Google Prototyper',
            photoURL: 'https://picsum.photos/seed/google/128/128'
        };
        localStorage.setItem('secure_pass_mock_user', JSON.stringify(mockUser));
        toast({ title: 'Prototype Mode', description: 'Simulated Google login successful.' });
        window.location.reload();
        return;
    }

    setLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      toast({ title: 'Welcome!', description: 'Successfully logged in with Google.' });
    } catch (error: any) {
      toast({ 
        title: 'Google Login failed', 
        description: error.message,
        variant: 'destructive' 
      });
    } finally {
      setLoading(false);
    }
  };

  if (authLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const buttonLabels = {
    signin: 'Login',
    signup: 'Create Account',
    forgot: 'Reset Password'
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-muted/30 px-4">
      <div className="mb-8 text-center">
        <div className="flex justify-center mb-4">
          <div className="rounded-full bg-primary/10 p-4">
            <Shield className="h-12 w-12 text-primary" />
          </div>
        </div>
        <h1 className="font-headline text-4xl font-bold tracking-tight text-primary">Secure Pass</h1>
        <p className="text-muted-foreground mt-2">Enterprise-grade secret management</p>
      </div>

      <Card className="w-full max-w-md shadow-xl border-t-4 border-t-primary">
        <CardHeader className="p-6 pb-0" />
        <CardContent className="grid gap-4 p-6">
          {!auth && (
            <Alert className="mb-2 bg-amber-50 border-amber-200 text-amber-800 dark:bg-amber-950/30 dark:border-amber-900/50 dark:text-amber-200">
                <Info className="h-4 w-4" />
                <AlertDescription className="text-xs">
                    Firebase configuration not detected. Running in <strong>Prototype Mode</strong>. You can log in with any credentials.
                </AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleEmailAuth} className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="m@example.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
            </div>
            
            {mode !== 'forgot' && (
              <div className="grid gap-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  {mode === 'signin' && (
                    <Button 
                      variant="link" 
                      className="px-0 font-normal h-auto text-xs"
                      onClick={() => setMode('forgot')}
                      type="button"
                    >
                      Forgot password?
                    </Button>
                  )}
                </div>
                <Input 
                  id="password" 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required 
                />
              </div>
            )}

            {mode === 'signup' && (
              <>
                <div className="grid gap-2">
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                  <Input 
                    id="confirmPassword" 
                    type="password" 
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required 
                  />
                </div>
                <div className="flex items-start space-x-2 mt-2">
                  <Checkbox 
                    id="terms" 
                    checked={agreedToTerms}
                    onCheckedChange={(checked) => setAgreedToTerms(checked === true)}
                    required 
                  />
                  <div className="grid gap-1.5 leading-none">
                    <label
                      htmlFor="terms"
                      className="text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      I agree to the <Button variant="link" className="h-auto p-0 text-xs text-primary font-bold">Terms of Service</Button> and <Button variant="link" className="h-auto p-0 text-xs text-primary font-bold">Privacy Policy</Button>
                    </label>
                  </div>
                </div>
              </>
            )}

            <Button type="submit" className="w-full mt-2" disabled={loading}>
              {loading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <>
                  {mode === 'signin' && <LogIn className="mr-2 h-4 w-4" />}
                  {mode === 'signup' && <UserPlus className="mr-2 h-4 w-4" />}
                  {mode === 'forgot' && <KeyRound className="mr-2 h-4 w-4" />}
                  {buttonLabels[mode]}
                </>
              )}
            </Button>
          </form>

          {mode === 'forgot' && (
            <Button variant="ghost" className="w-full" onClick={() => setMode('signin')}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Login
            </Button>
          )}

          {mode !== 'forgot' && (
            <>
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-muted-foreground">
                    Or continue with
                  </span>
                </div>
              </div>
              <Button variant="outline" type="button" onClick={handleGoogleLogin} disabled={loading}>
                <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512">
                  <path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z"></path>
                </svg>
                Google
              </Button>
            </>
          )}
        </CardContent>
        <CardFooter className="flex flex-col p-6 pt-0">
          {mode === 'signin' ? (
            <p className="text-center text-sm text-muted-foreground">
              Don&apos;t have an account?{' '}
              <Button variant="link" className="p-0 h-auto font-semibold" onClick={() => setMode('signup')}>
                Create Account
              </Button>
            </p>
          ) : mode === 'signup' ? (
            <p className="text-center text-sm text-muted-foreground">
              Already have an account?{' '}
              <Button variant="link" className="p-0 h-auto font-semibold" onClick={() => setMode('signin')}>
                Login
              </Button>
            </p>
          ) : null}
        </CardFooter>
      </Card>
    </div>
  );
}
