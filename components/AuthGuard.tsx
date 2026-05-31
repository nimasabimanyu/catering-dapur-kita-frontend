'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState, ReactNode } from 'react';
import { isLoggedIn, isAdmin } from '@/lib/auth';

interface GuardProps {
  children: ReactNode;
  requireAdmin?: boolean;
}

export default function AuthGuard({ children, requireAdmin: needAdmin = false }: GuardProps) {
  const router = useRouter();
  const [ok, setOk] = useState(false);

  useEffect(() => {
    if (!isLoggedIn()) {
      alert('Kamu harus login dulu untuk mengakses halaman ini.');
      router.replace('/login');
      return;
    }
    if (needAdmin && !isAdmin()) {
      alert('Halaman ini khusus untuk admin.');
      router.replace('/');
      return;
    }
    setOk(true);
  }, [router, needAdmin]);

  if (!ok) {
    return (
      <div className="container" style={{ padding: 60, textAlign: 'center' }}>
        <div className="loading">
          <span className="spinner"></span>Memuat...
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
