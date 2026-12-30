import { useEffect, useState } from 'react'
import appwriteService from "../appwrite/conf"
import { Container, PostCard } from '../components'

function Home() {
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

    if (loading || error || posts.length === 0) {
        return (
            <div className="w-full py-20 text-center">
                <Container>
                    <p className="text-xs font-medium uppercase tracking-[0.18em] text-terracotta mb-3">
                        The Journal
                    </p>
                    <h1
                        role={error ? 'alert' : undefined}
                        className={`font-serif text-3xl font-medium ${error ? 'text-terracotta-dark' : 'text-ink'}`}
                    >
                        {loading ? 'Gathering stories...' : error || 'No stories published yet.'}
                    </h1>
                </Container>
            </div>
        )
    }

    return (
        <div className="w-full py-12">
            <Container>
                <div className="mb-10 pb-4 border-b border-border-warm flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-terracotta mb-1.5">
                            Latest Dispatches
                        </p>
                        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-ink">
                            All Stories
                        </h1>
                    </div>
                    <span className="text-xs uppercase tracking-[0.14em] text-muted">
                        {posts.length} {posts.length === 1 ? 'Essay' : 'Essays'}
                    </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
                    {posts.map((post) => (
                        <PostCard key={post.$id} {...post} />
                    ))}
                </div>
            </Container>
        </div>
    )
}

export default Home
