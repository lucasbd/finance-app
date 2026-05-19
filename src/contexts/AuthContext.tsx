import {
    createContext,
    useContext,
    useEffect,
    useState,
} from 'react'

import type { Session, User } from '@supabase/supabase-js'

import { supabase } from '../services/supabase'

type AuthContextType = {
    user: User | null
    session: Session | null
    loading: boolean

    signIn: (
        email: string,
        password: string
    ) => Promise<void>

    signUp: (
        firstName: string,
        lastName: string,
        email: string,
        password: string
    ) => Promise<void>

    signOut: () => Promise<void>

    resetPassword: (
        email: string
    ) => Promise<void>
}

const AuthContext = createContext<AuthContextType>(
    {} as AuthContextType
)

export function AuthProvider({
    children,
}: {
    children: React.ReactNode
}) {
    const [user, setUser] = useState<User | null>(null)

    const [session, setSession] =
        useState<Session | null>(null)

    const [loading, setLoading] = useState(true)

    useEffect(() => {
        supabase.auth.getSession().then(({ data }) => {
            setSession(data.session)
            setUser(data.session?.user ?? null)
            setLoading(false)
        })

        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange(
            (_event, session) => {
                setSession(session)
                setUser(session?.user ?? null)
            }
        )

        return () => {
            subscription.unsubscribe()
        }
    }, [])

    async function signIn(
        email: string,
        password: string
    ) {
        const { error } =
            await supabase.auth.signInWithPassword({
                email,
                password,
            })

        if (error) {
            throw error
        }
    }

    async function signUp(
        firstName: string,
        lastName: string,
        email: string,
        password: string
    ) {
        const { error } =
            await supabase.auth.signUp({
                email,
                password,

                options: {
                    data: {
                        first_name: firstName,
                        last_name: lastName,

                        full_name:
                            `${firstName} ${lastName}`,
                    },
                },
            })

        if (error) {
            throw error
        }
    }

    async function signOut() {
        await supabase.auth.signOut()
    }

    async function resetPassword(
  email: string
) {

  const { error } =
    await supabase.auth.resetPasswordForEmail(
      email,
      {
        redirectTo:
          'https://seusaldo.pages.dev/reset-password',
      }
    )

  if (error) {
    throw error
  }
}

    return (
        <AuthContext.Provider
            value={{
                user,
                session,
                loading,
                signIn,
                signUp,
                signOut,
                resetPassword,
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    return useContext(AuthContext)
}