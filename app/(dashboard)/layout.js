'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import { DataProvider } from '../../context/DataContext';
import Sidebar from '../../components/Sidebar';
import Topbar from '../../components/Topbar';

function FullScreenLoader() {
  return (
    <div
      style={{
        minHeight: '100vh',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--muted, #64748b)',
        fontSize: '0.9rem',
      }}
    >
      Loading…
    </div>
  );
}

export default function DashboardLayout({ children }) {
  const { isAuthenticated, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.replace('/login');
    }
  }, [loading, isAuthenticated, router]);

  // While we're checking for a stored session, or right after a redirect to
  // /login has been triggered, don't flash the dashboard shell.
  if (loading || !isAuthenticated) {
    return <FullScreenLoader />;
  }

  return (
    <DataProvider>
      <Sidebar />
      <main className="main">
        <Topbar />
        <div className="content">{children}</div>
      </main>
    </DataProvider>
  );
}
