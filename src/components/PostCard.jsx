import appwriteService from '../appwrite/conf'
import { Link } from 'react-router-dom'

function PostCard({ $id, title, featuredImage }) {
    return (
        <Link to={`/post/${$id}`} className="group block h-full">
            <article className="h-full flex flex-col bg-surface rounded-2xl border border-border-warm overflow-hidden transition-all duration-300 hover:shadow-md hover:border-sage-muted">
                <div className="w-full overflow-hidden bg-parchment">
                    <img
                        src={appwriteService.getFileView(featuredImage)}
                        alt={title}
                        className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted mb-2">
                            Journal Story
                        </p>
                        <h2 className="font-serif text-xl font-semibold leading-snug text-ink group-hover:text-terracotta transition-colors duration-200">
                            {title}
                        </h2>
                    </div>
                    <span className="inline-flex items-center gap-1 text-sm font-medium text-terracotta group-hover:gap-2 transition-all duration-200">
                        Read story <span aria-hidden="true">&rarr;</span>
                    </span>
                </div>
            </article>
        </Link>
    )
}

export default PostCard
