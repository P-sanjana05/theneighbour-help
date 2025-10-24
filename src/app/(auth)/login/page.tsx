'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Loader2 } from 'lucide-react';
import { FirebaseError } from 'firebase/app';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/use-auth';
import { Logo } from '@/components/Logo';
import { useTranslation } from '@/hooks/use-translation';
import { useEffect } from 'react';

const formSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { login, user, loading, firebaseUser } = useAuth();
  const { t } = useTranslation();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: 'user@test.com',
      password: 'password',
    },
  });

  useEffect(() => {
    // This effect runs after a login attempt.
    if (!loading && firebaseUser) {
      if (user) { // app user profile is also loaded
        toast({
          title: 'Login Successful',
          description: `Welcome back, ${user.name || user.email}!`,
        });
        if (!user.name || !user.flatNumber || !user.societyId) {
          router.push(`/setup-profile`);
        } else {
          router.push('/home');
        }
      }
      // If firebaseUser exists but user profile doesn't, AuthProvider will handle fetching it.
      // The loading state will be true until it's resolved.
    }
  }, [firebaseUser, user, loading, router, toast]);

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      await login(values.email, values.password);
      // Don't navigate here. Let the useEffect handle it based on auth state.
    } catch (error: any) {
      let description = 'An unexpected error occurred. Please try again.';
      if (error instanceof FirebaseError) {
        if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
          description = 'Invalid email or password. Please try again.';
        }
      }
       toast({
        variant: 'destructive',
        title: 'Login Failed',
        description: description,
      });
    }
  };

  return (
    <Card className="w-full max-w-sm">
      <CardHeader className="items-center text-center">
        <Logo />
        <CardTitle className="text-2xl">{t('login.title')}</CardTitle>
        <CardDescription>{t('login.subtitle')}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">{t('login.email')}</Label>
            <Input
              id="email"
              type="email"
              placeholder="m@example.com"
              {...form.register('email')}
            />
            {form.formState.errors.email && (
              <p className="text-sm text-destructive">{form.formState.errors.email.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">{t('login.password')}</Label>
            <Input id="password" type="password" {...form.register('password')} />
             {form.formState.errors.password && (
              <p className="text-sm text-destructive">{form.formState.errors.password.message}</p>
            )}
          </div>
          <Button type="submit" className="w-full" disabled={form.formState.isSubmitting || loading}>
            {(form.formState.isSubmitting || loading) && (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            )}
            {t('login.button')}
          </Button>
        </form>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <p className="text-center text-sm text-muted-foreground">
          {t('login.no_account')}{' '}
          <Link href="/signup" className="underline underline-offset-4 hover:text-primary">
            {t('login.signup')}
          </Link>
        </p>
         <p className="text-xs text-muted-foreground">Demo: user@test.com / password</p>
      </CardFooter>
    </Card>
  );
}
