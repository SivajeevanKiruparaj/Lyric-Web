import Navbar from './Navbar'
import Sidebar from './Sidebar'

export default function Layout({ children }) {
    return (
        <div style={{ minHeight: '100vh', background: 'radial-gradient(circle at top left, #dbeafe, transparent 40%)' }}>
            <Navbar />
            <div className="container layout-grid">
                <Sidebar />
                <main style={{ flex: 1, minWidth: 0 }}>
                    {children}
                </main>
            </div>
        </div>
    )
}
