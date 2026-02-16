import { Music, Plus, Search, User } from 'lucide-react'

export default function Navbar() {
    return (
        <nav className="glass" style={{
            position: 'sticky', top: 0, zIndex: 100,
            padding: '0.75rem 0', marginBottom: '1rem',
            backgroundColor: 'rgba(255,255,255,0.85)'
        }}>
            <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

                {/* Logo */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '800', fontSize: '1.25rem', color: 'var(--primary)' }}>
                    <Music size={28} />
                    <span>LyricWeb</span>
                </div>

                {/* Search Bar */}
                <div style={{ position: 'relative', width: '300px', display: 'none', md: { display: 'block' } }}>
                    <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                    <input
                        type="text"
                        placeholder="Search lyrics..."
                        style={{
                            width: '100%', padding: '0.5rem 1rem 0.5rem 2.5rem',
                            borderRadius: '999px', border: '1px solid var(--border)',
                            background: 'var(--surface)', color: 'var(--text-main)',
                            outline: 'none', transition: 'box-shadow 0.2s'
                        }}
                    />
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <button className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Plus size={18} />
                        <span>Post</span>
                    </button>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', cursor: 'pointer' }}>
                        <User size={20} />
                    </div>
                </div>

            </div>
        </nav>
    )
}
