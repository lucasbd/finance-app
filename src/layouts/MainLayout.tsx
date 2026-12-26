import { useEffect, useState } from 'react'
import { Sidebar } from '../components/Sidebar'
import { Header } from '../components/Header'
import { useAuth } from '../contexts/AuthContext'
import { ensureDefaultCategories } from '../services/categories'

type Props = {
  children: React.ReactNode
  headerContent?: React.ReactNode
}

// Usuários já verificados nesta sessão: evita repetir a consulta
// a cada troca de página
const usuariosVerificados = new Set<string>()

export function MainLayout({
  children,
  headerContent,
}: Props) {

  const { user } = useAuth()

  const [sidebarOpen, setSidebarOpen] =
    useState(false)

  const [verificadoPara, setVerificadoPara] =
    useState<string | null>(null)

  useEffect(() => {

    if (!user || usuariosVerificados.has(user.id)) {
      return
    }

    const userId = user.id

    ensureDefaultCategories(userId)
      .then(() => {
        usuariosVerificados.add(userId)
      })
      .catch((error) => {
        // Não bloqueia o app. Tenta de novo na próxima página.
        console.error(error)
      })
      .finally(() => {
        setVerificadoPara(userId)
      })

  }, [user])

  const pronto =
    !!user &&
    (usuariosVerificados.has(user.id) ||
      verificadoPara === user.id)

  if (!pronto) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-100">
        <p className="text-sm text-zinc-500">
          Preparando sua conta...
        </p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-zinc-100">
      <Sidebar
        open={sidebarOpen}
        setOpen={setSidebarOpen}
      />
      <div className="flex min-h-screen flex-col">
        <Header
          setSidebarOpen={setSidebarOpen}
        >
          {headerContent}
        </Header>
        <main className="flex-1 px-8 pb-8 pt-2">
          {children}
        </main>
      </div>
    </div>
  )
}