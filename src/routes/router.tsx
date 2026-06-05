import {
    createBrowserRouter,
    Navigate,
} from 'react-router-dom'

import { LoginPage } from '../pages/LoginPage'
import { DashboardPage } from '../pages/DashboardPage'

import { useAuth } from '../contexts/AuthContext'

import { ResetPasswordPage }
from '../pages/ResetPasswordPage'

import { SettingsPage }
from '../pages/SettingsPage'

import { ExportPage }
from '../pages/ExportsPage'

import { ReportsPage }
from '../pages/ReportsPage'

function ProtectedRoute({
    children,
}: {
    children: React.ReactNode
}) {
    const { user, loading } = useAuth()

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                Carregando...
            </div>
        )
    }

    if (!user) {
        return <Navigate to="/" replace />
    }

    return children
}

export const router = createBrowserRouter([
    {
        path: '/',
        element: <LoginPage />,
    },

    {
        path: '/dashboard',
        element: (
            <ProtectedRoute>
                <DashboardPage />
            </ProtectedRoute>
        ),
    },

    {
  path: '/reset-password',
  element: <ResetPasswordPage />,
},

{
  path: '/settings',
  element: (
    <ProtectedRoute>
      <SettingsPage />
    </ProtectedRoute>
  ),
},

{
  path: '/exports',
  element: (
    <ProtectedRoute>
      <ExportPage />
    </ProtectedRoute>
  ),
},

{
  path: '/reports',
  element: (
    <ProtectedRoute>
      <ReportsPage />
    </ProtectedRoute>
  ),
},

])

