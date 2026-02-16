import { useState } from 'react'
import { supabase } from '../supabaseClient'
import { Music } from 'lucide-react'

export default function Auth() {
    const [loading, setLoading] = useState(false)

    const handleLogin = async (e) => {
        e.preventDefault()
        setLoading(true)
        const { error } = await supabase.auth.signInWithOAuth({
            provider: 'google',
        })
        if (error) alert(error.message)
        setLoading(false)
    }

    return (
        <div style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            minHeight: '100vh', background: 'radial-gradient(circle at center, #dbeafe, #eff6ff)'
        }}>
            <div className="glass" style={{
                padding: '3rem', borderRadius: '1.5rem', textAlign: 'center',
                background: 'white', maxWidth: '400px', width: '90%'
            }}>
                <div style={{ display: 'inline-flex', padding: '1rem', background: 'var(--primary-light)', borderRadius: '50%', color: 'white', marginBottom: '1.5rem' }}>
                    <Music size={40} />
                </div>

                <h1 style={{ margin: '0 0 0.5rem 0', fontSize: '2rem', color: 'var(--text-main)' }}>Welcome</h1>
                <p style={{ margin: '0 0 2rem 0', color: 'var(--text-secondary)' }}>Sign in to start sharing lyrics</p>

                <button
                    onClick={handleLogin}
                    disabled={loading}
                    className="btn"
                    style={{
                        width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem',
                        background: 'white', border: '1px solid var(--border)', color: 'var(--text-main)',
                        fontSize: '1rem'
                    }}
                >
                    <img src="https://www.google.com/favicon.ico" alt="Google" style={{ width: '20px' }} />
                    {loading ? 'Connecting...' : 'Continue with Google'}
                </button>
            </div>
        </div>
    )
}
