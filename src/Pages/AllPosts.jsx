import {useState , useEffect} from 'react'
import appwriteService from '../appwrite/conf'
import {Container , PostCard} from '../components'
function AllPosts() {
    const [posts , setPosts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    useEffect(()=>{
        appwriteService.getPosts()
            .then((posts)=>{
                setPosts(posts.rows)
            })
            .catch((fetchError) => {
                console.error('Unable to load posts:', fetchError)
                setError(fetchError.message || 'Unable to load posts.')
            })
            .finally(() => setLoading(false))
    },[])

    return (
        <div className='w-full py-8 '>
            <Container>
                <div className='flex flex-wrap'>
                    {loading && <p className="w-full py-8 text-center">Loading posts...</p>}
                    {error && <p role="alert" className="w-full py-8 text-center text-red-600">{error}</p>}
                    {!loading && !error && posts.length === 0 && (
                        <p className="w-full py-8 text-center">No posts yet.</p>
                    )}
                    {posts.map((post)=>(
                        <div className='p-2 w-1/4' key={post.$id}>
                            <PostCard {...post}/>
                        </div>
                    ))}
                </div>
            </Container>
        </div>
    )
}

export default AllPosts
