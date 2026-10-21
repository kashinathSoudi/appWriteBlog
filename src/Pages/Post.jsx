import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import appwriteService from "../appwrite/conf";
import { Button, Container } from "../components";
import parse from "html-react-parser";
import { useSelector } from "react-redux";

export default function Post() {
    const [post, setPost] = useState(null);
    const [error, setError] = useState('');
    const { slug } = useParams();
    const navigate = useNavigate();

    const userData = useSelector((state) => state.auth.userData);

    const isAuthor = post && userData ? post.userId === userData.$id : false;

    useEffect(() => {
        if (slug) {
            appwriteService.getPost(slug)
                .then(setPost)
                .catch((fetchError) => {
                    console.error('Unable to load post:', fetchError)
                    setError(fetchError.message || 'Unable to load this post.')
                })
        } else navigate("/");
    }, [slug, navigate]);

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
    };

    if (error) {
        return <p role="alert" className="py-8 text-center text-red-600">{error}</p>
    }

    return post ? (
        <div className="py-8">
            <Container>
                <div className="w-full flex justify-center mb-4 relative border rounded-xl p-2">
                    <img
                        src={appwriteService.getFileView(post.featuredImage)}
                        alt={post.title}
                        className="max-h-[70vh] w-full rounded-xl object-contain"
                    />

                    {isAuthor && (
                        <div className="absolute right-6 top-6">
                            <Link to={`/edit-post/${post.$id}`}>
                                <Button bgColor="bg-green-500" className="mr-3">
                                    Edit
                                </Button>
                            </Link>
                            <Button bgColor="bg-red-500" onClick={deletePost}>
                                Delete
                            </Button>
                        </div>
                    )}
                </div>
                <div className="w-full mb-6">
                    <h1 className="text-2xl font-bold">{post.title}</h1>
                </div>
                <div className="browser-css">
                    {parse(post.content)}
                    </div>
            </Container>
        </div>
    ) : null;
}
