import { Home, Flame, Heart, User } from 'lucide-react'

export default function Sidebar() {
    const menuItems = [
        { icon: <Home size={22} />, label: 'Home', active: true },
        { icon: <Flame size={22} />, label: 'Trending', active: false },
        { icon: <Heart size={22} />, label: 'Liked', active: false },
        { icon: <User size={22} />, label: 'Profile', active: false },
    ]

    return (
        <aside className="glass sidebar">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {menuItems.map((item, index) => (
                    <button
                        key={index}
                        className={`sidebar-menu-btn ${item.active ? 'active' : ''}`}
                    >
                        {item.icon}
                        <span>{item.label}</span>
                    </button>
                ))}
            </div>
        </aside>
    )
}
