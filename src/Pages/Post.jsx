import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import appwriteService from "../appwrite/conf"
import { Button, Container } from "../components"
import parse from "html-react-parser"
import { useSelector } from "react-redux"

export default function Post() {
    const [post, setPost] = useState(null)
    const [error, setError] = useState('')
    const { slug } = useParams()
    const navigate = useNavigate()

    const userData = useSelector((state) => state.auth.userData)

    const isAuthor = post && userData ? post.userId === userData.$id : false

    useEffect(() => {
        if (slug) {
            appwriteService.getPost(slug)
                .then(setPost)
                .catch((fetchError) => {
                    console.error('Unable to load post:', fetchError)
                    setError(fetchError.message || 'Unable to load this post.')
                })
        } else navigate("/")
    }, [slug, navigate])

    const deletePost = async () => {
        try {
            await appwriteService.deletePost(post.$id)
            navigate("/")
            try {
                await appwriteService.deleteFile(post.featuredImage)
            } catch (cleanupError) {
                console.error('Post deleted, but its image could not be removed:', cleanupError)
            }
        } catch (deleteError) {
            console.error('Unable to delete post:', deleteError)
            setError(deleteError.message || 'Unable to delete this post.')
        }
    }

    if (error) {
        return <p role="alert" className="py-16 text-center text-terracotta-dark">{error}</p>
    }

    return post ? (
        <article className="py-12">
            <Container>
                <div className="max-w-4xl mx-auto">
                    <div className="w-full flex justify-center mb-8 relative bg-surface border border-border-warm rounded-2xl p-2 shadow-sm overflow-hidden">
                        <img
                            src={appwriteService.getFileView(post.featuredImage)}
                            alt={post.title}
                            className="max-h-[70vh] w-full rounded-xl object-contain"
                        />

                        {isAuthor && (
                            <div className="absolute right-5 top-5 flex gap-2">
                                <Link to={`/edit-post/${post.$id}`}>
                                    <Button bgColor="bg-sage hover:opacity-90">
                                        Edit
                                    </Button>
                                </Link>
                                <Button bgColor="bg-terracotta hover:bg-terracotta-dark" onClick={deletePost}>
                                    Delete
                                </Button>
                            </div>
                        )}
                    </div>
                    <header className="mb-8 pb-6 border-b border-border-warm">
                        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-terracotta mb-2">
                            Featured Essay
                        </p>
                        <h1 className="font-serif text-3xl sm:text-5xl font-semibold leading-tight text-ink">
                            {post.title}
                        </h1>
                    </header>
                    <div className="browser-css">
                        {parse(post.content)}
                    </div>
                </div>
            </Container>
        </article>
    ) : null
}
