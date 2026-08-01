import { Navigate, createBrowserRouter } from 'react-router-dom';
import { LoginPage } from '../features/auth/pages/LoginPage';
import { RegisterPage } from '../features/auth/pages/RegisterPage';
import { RoomDetailPage } from '../features/rooms/pages/RoomDetailPage';
import { RoomsPage } from '../features/rooms/pages/RoomsPage';
import { getToken } from '../shared/lib/auth';

function RequireAuth({ children }: { children: React.ReactNode }) {
  if (!getToken()) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export const router = createBrowserRouter([
  { path: '/', element: <Navigate to="/login" replace /> },
  { path: '/login', element: <LoginPage /> },
  { path: '/register', element: <RegisterPage /> },
  {
    path: '/rooms',
    element: (
      <RequireAuth>
        <RoomsPage />
      </RequireAuth>
    ),
  },
  {
    path: '/rooms/:id',
    element: (
      <RequireAuth>
        <RoomDetailPage />
      </RequireAuth>
    ),
  },
]);