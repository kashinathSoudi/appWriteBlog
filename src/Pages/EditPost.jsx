import {useEffect , useState} from 'react'
import {Container , PostForm} from '../components'
import appwriteService from '../appwrite/conf'
import { useNavigate, useParams } from 'react-router-dom'
function EditPost() {
    const [post,setPost] = useState(null)
    const [error, setError] = useState('')
    const {slug} = useParams()
    const navigate = useNavigate()

    useEffect(()=>{
        if(slug){
            appwriteService.getPost(slug)
                .then((post) => {
                    setPost(post)
                })
                .catch((fetchError) => {
                    console.error('Unable to load post for editing:', fetchError)
                    setError(fetchError.message || 'Unable to load this post.')
                })
        }
    },[slug,navigate])
    return (
        error ? <p role="alert" className="py-8 text-center text-red-600">{error}</p> : post ? (
            <div className='py-8 '>
                <Container>
                    <PostForm post={post}/>
                </Container>
            </div>
        ) : <p className="py-8 text-center">Loading post...</p>
    )
}

export default EditPost
