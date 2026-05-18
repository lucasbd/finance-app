import React from 'react'
import ReactDOM from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { Toaster } from 'sonner'

import './styles/global.css'

import { router } from './routes/router'

import { AuthProvider } from './contexts/AuthContext'

ReactDOM.createRoot(
  document.getElementById('root')!
).render(
  <React.StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
      <Toaster
        richColors
        position="top-right"
      />
    </AuthProvider>
  </React.StrictMode>,
)