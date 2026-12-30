import { useState, useEffect } from 'react'
import appwriteService from '../appwrite/conf'
import { Container, PostCard } from '../components'

function AllPosts() {
    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        appwriteService.getPosts()
            .then((posts) => {
                setPosts(posts.rows)
            })
            .catch((fetchError) => {
                console.error('Unable to load posts:', fetchError)
                setError(fetchError.message || 'Unable to load posts.')
            })
            .finally(() => setLoading(false))
    }, [])

    return (
        <div className="w-full py-12">
            <Container>
                <div className="mb-10 pb-4 border-b border-border-warm flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-terracotta mb-1.5">
                            Archive
                        </p>
                        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-ink">
                            All Stories
                        </h1>
                    </div>
                    {!loading && !error && (
                        <span className="text-xs uppercase tracking-[0.14em] text-muted">
                            {posts.length} {posts.length === 1 ? 'Essay' : 'Essays'}
                        </span>
                    )}
                </div>
                {loading && (
                    <p className="w-full py-16 text-center font-serif text-xl text-muted">
                        Gathering stories...
                    </p>
                )}
                {error && (
                    <p role="alert" className="w-full py-16 text-center text-terracotta-dark">
                        {error}
                    </p>
                )}
                {!loading && !error && posts.length === 0 && (
                    <p className="w-full py-16 text-center font-serif text-xl text-muted">
                        No stories published yet.
                    </p>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
                    {posts.map((post) => (
                        <PostCard key={post.$id} {...post} />
                    ))}
                </div>
            </Container>
        </div>
    )
}

export default AllPosts
