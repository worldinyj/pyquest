import { Navigate, Outlet } from 'react-router-dom';
import { useProgressStore } from '@/features/progress/progressStore';

export function ProfileGuard() {
  const hydrated = useProgressStore((state) => state.hydrated);
  const profile = useProgressStore((state) => state.profile);

  if (!hydrated) {
    return <div className="min-h-screen bg-bg" aria-busy="true" />;
  }

  if (!profile) {
    return <Navigate to="/welcome" replace />;
  }

  return <Outlet />;
}
