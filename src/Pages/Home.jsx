import {useEffect, useState} from 'react'
import appwriteService from "../appwrite/conf";
import {Container, PostCard} from '../components'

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
            <div className="w-full py-8 mt-4 text-center">
                <Container>
                    <div className="flex flex-wrap">
                        <div className="p-2 w-full">
                            <h1 role={error ? 'alert' : undefined} className="text-2xl font-bold hover:text-gray-500">
                                {loading ? 'Loading posts...' : error || 'No posts yet.'}
                            </h1>
                        </div>
                    </div>
                </Container>
            </div>
        )
    }
    return (
        <div className='w-full py-8'>
            <Container>
                <div className='flex flex-wrap'>
                    {posts.map((post) => (
                        <div key={post.$id} className='p-2 w-1/4'>
                            <PostCard {...post} />
                        </div>
                    ))}
                </div>
            </Container>
        </div>
    )
}

export default Home