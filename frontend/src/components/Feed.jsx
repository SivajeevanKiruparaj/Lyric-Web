import { useState, useEffect } from 'react'
import Compose from './Compose'
import LyricCard from './LyricCard'

export default function Feed() {
    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(true)

    const fetchPosts = async () => {
        try {
            const res = await fetch('http://localhost:8000/api/lyrics')
            if (res.ok) {
                const data = await res.json()
                setPosts(data)
            }
        } catch (error) {
            console.error("Failed to fetch posts", error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchPosts()
    }, [])

    const handlePostCreated = (newPost) => {
        setPosts([newPost, ...posts])
    }

    return (
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <Compose onPostCreated={handlePostCreated} />

            {loading ? (
                <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>Loading...</div>
            ) : (
                posts.map(post => (
                    <LyricCard key={post.id} post={post} />
                ))
            )}

            {!loading && posts.length === 0 && (
                <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>
                    No posts yet. Be the first to share!
                </div>
            )}
        </div>
    )
}
