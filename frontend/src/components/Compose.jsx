import { useState } from 'react'
import { Send, Image } from 'lucide-react'
import { supabase } from '../supabaseClient'

export default function Compose({ onPostCreated }) {
    const [content, setContent] = useState('')
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!content.trim()) return

        setLoading(true)
        try {
            // Get current user
            const { data: { session } } = await supabase.auth.getSession()
            const author = session?.user?.email?.split('@')[0] || 'Anonymous'

            const response = await fetch('http://localhost:8000/api/lyrics', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ content, author }),
            })

            if (!response.ok) throw new Error('Failed to post')

            const newPost = await response.json()
            console.log('Post created:', newPost)
            setContent('')
            if (onPostCreated) onPostCreated(newPost)
        } catch (error) {
            console.error('Error:', error)
            alert('Failed to post lyric')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="glass" style={{
            borderRadius: '1rem', padding: '1.5rem', marginBottom: '2rem',
            background: 'white'
        }}>
            <form onSubmit={handleSubmit}>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary-light)', flexShrink: 0 }}></div>
                    <textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder="What's on your mind? Share your lyrics..."
                        rows={3}
                        style={{
                            width: '100%', border: 'none', resize: 'none', outline: 'none',
                            fontSize: '1.125rem', fontFamily: 'inherit', background: 'transparent'
                        }}
                    />
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem', borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
                    <button type="button" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', component: 'button', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--primary)' }}>
                        <Image size={20} />
                        <span style={{ fontWeight: 600 }}>Media</span>
                    </button>

                    <button
                        type="submit"
                        disabled={!content.trim() || loading}
                        className="btn btn-primary"
                        style={{
                            display: 'flex', alignItems: 'center', gap: '0.5rem',
                            padding: '0.5rem 1.25rem', opacity: content.trim() ? 1 : 0.5
                        }}
                    >
                        <span>{loading ? 'Posting...' : 'Post'}</span>
                        <Send size={16} />
                    </button>
                </div>
            </form>
        </div>
    )
}
