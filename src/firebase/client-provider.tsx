'use client';

// Offline mode: this provider is no longer needed. Keep a passthrough to avoid refactors.
type FirebaseClientProviderProps = { children: React.ReactNode };
export function FirebaseClientProvider({ children }: FirebaseClientProviderProps) {
  return <>{children}</>;
}
