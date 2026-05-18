type Props = {
    children: React.ReactNode
}

export function AuthLayout({ children }: Props) {
    return (
        <div className="min-h-screen bg-zinc-100 flex items-center justify-center p-4">
            {children}
        </div>
    )
}