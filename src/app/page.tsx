'use client';
import { useRouter } from 'next/navigation';
import { useUser } from '@/firebase';
import { useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import Login from './login/page';

export default function Home() {
  const { user, loading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const isGuest = sessionStorage.getItem('guestMode') === 'true';
      if (user || isGuest) {
        window.location.assign('/dashboard');
      }
    }
  }, [user, loading, router]);

  if (loading) {
    // We check for guest mode here too, to avoid a flash of the loading spinner, but the redirect is handled in useEffect.
    const isGuest = typeof window !== 'undefined' && sessionStorage.getItem('guestMode') === 'true';
    if (isGuest) {
       // Returning null here while the effect redirects.
       return null;
    }
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }
  
  // If not loading and no user, show login page.
  // The guest check is handled in the effect.
  if (!user) {
    return <Login />;
  }

  // If user is logged in or guest, the effect will redirect to dashboard.
  // Returning null here prevents a flash of the login page.
  return null;
}
