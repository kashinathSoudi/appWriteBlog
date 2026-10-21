import { useEffect, useRef, useState } from 'react'
import {useForm, useWatch} from 'react-hook-form'
import {Button , Input , SelectBtn , RTE} from '../index'
import appwriteService from '../../appwrite/conf'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'


function PostForm({post}) {
    const {register , handleSubmit , setValue , control , getValues} = useForm({
        defaultValues : {
            title : post ?.title || '',
            slug : post ?.slug || post?.$id || '',
            content : post ?.content || '',
            status : post ?.status || 'active',
        },
    })

    const navigate = useNavigate()
    const userData = useSelector(state=>state.auth ?.userData)
    const [error, setError] = useState('')
    const title = useWatch({ control, name: 'title' })
    const isInitialTitle = useRef(true)

    const submit = async (data) => {
        setError('')
        let uploadedFileId
        try {
            const image = data.image?.[0]
            const file = image ? await appwriteService.uploadFile(image) : null
            uploadedFileId = file?.$id

            const postData = {
                title: data.title,
                slug: data.slug,
                content: data.content,
                status: data.status,
                userId: post ? post.userId : userData?.$id,
                featuredImage: uploadedFileId || post?.featuredImage,
            }

            const dbPost = post
                ? await appwriteService.updatePost(post.$id, postData)
                : await appwriteService.createPost(postData)

            if (dbPost) {
                if (uploadedFileId && post?.featuredImage) {
                    try {
                        await appwriteService.deleteFile(post.featuredImage)
                    } catch (cleanupError) {
                        console.error('Post saved, but the previous image could not be deleted:', cleanupError)
                    }
                }
                navigate(`/post/${dbPost.$id}`)
            }
        } catch (submitError) {
            if (uploadedFileId) {
                try {
                    await appwriteService.deleteFile(uploadedFileId)
                } catch (cleanupError) {
                    console.error('Unable to clean up the uploaded image:', cleanupError)
                }
            }
            setError(submitError.message || 'Unable to save this post. Please try again.')
        }
    }

    const slugTransform = (value = '') => value
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')

    useEffect(() => {
        if (isInitialTitle.current) {
            isInitialTitle.current = false
            return
        }
        setValue('slug', slugTransform(title), { shouldValidate: true })
    }, [title, setValue])

    return (
            <form onSubmit={handleSubmit(submit)} className="flex flex-wrap">
            <div className="w-2/3 px-2">
                <Input
                    label="Title :"
                    placeholder="Title"
                    className="mb-4"
                    {...register("title", { required: true })}
                />
                <Input
                    label="Slug :"
                    placeholder="Slug"
                    className="mb-4"
                    {...register("slug", { required: true })}
                    onInput={(e) => {
                        setValue("slug", slugTransform(e.currentTarget.value), { shouldValidate: true });
                    }}
                />
                <RTE label="Content :" name="content" control={control} defaultValue={getValues("content")} />
            </div>
            <div className="w-1/3 px-2">
                <Input
                    label="Featured Image :"
                    type="file"
                    className="mb-4"
                    accept="image/png, image/jpeg, image/gif"
                    {...register("image", { required: !post })}
                />
                {post && (
                    <div className="w-full mb-4">
                        <img
                            src={appwriteService.getFileView(post.featuredImage)}
                            alt={post.title}
                            className="rounded-lg"
                        />
                    </div>
                )}
                <SelectBtn
                    options={["active", "inactive"]}
                    label="Status"
                    className="mb-4"
                    {...register("status", { required: true })}
                />
                <Button type="submit" bgColor={post ? "bg-green-500" : undefined} className="w-full">
                    {post ? "Update" : "Submit"}
                </Button>
            </div>
            {error && <p role="alert" className="w-full px-2 pt-4 text-red-600">{error}</p>}
        </form>
    )
}



export default PostForm
