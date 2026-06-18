import React from 'react';

/**
 * Global wrapper. Reserved for a Supabase auth/session provider once
 * the login UI and progress-tracking features are built out.
 */
export default function Root({ children }: { children: React.ReactNode }): React.JSX.Element {
  return <>{children}</>;
}
