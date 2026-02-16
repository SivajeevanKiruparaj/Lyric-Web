import { Heart, MessageCircle, Share2, MoreHorizontal } from 'lucide-react'

export default function LyricCard({ post }) {
    return (
        <article className="glass" style={{
            borderRadius: '1rem', padding: '1.5rem', marginBottom: '1.5rem',
            background: 'white'
        }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#eee' }}></div>
                    <div>
                        <h3 style={{ margin: 0, fontSize: '1rem' }}>{post.author}</h3>
                        <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>2h ago</span>
                    </div>
                </div>
                <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}>
                    <MoreHorizontal size={20} />
                </button>
            </div>

            {/* Content */}
            <div style={{ marginBottom: '1.5rem', whiteSpace: 'pre-line', fontSize: '1.125rem', lineHeight: '1.6' }}>
                {post.content}
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', gap: '1.5rem', borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
                <button style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}>
                    <Heart size={20} />
                    <span>{post.likes}</span>
                </button>
                <button style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}>
                    <MessageCircle size={20} />
                    <span>{post.comments}</span>
                </button>
                <button style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}>
                    <Share2 size={20} />
                    <span>Share</span>
                </button>
            </div>
        </article>
    )
}
