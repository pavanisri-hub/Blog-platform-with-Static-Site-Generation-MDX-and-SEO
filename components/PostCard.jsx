import Link from 'next/link'

export default function PostCard({ post }) {
    return (
        <article
            data-testid={`post-card-${post.slug}`}
            className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
        >
            <div className="flex justify-between items-center mb-4">
                <span className="text-sm text-gray-500 dark:text-gray-400">
                    {new Date(post.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                    })}
                </span>
                {post.readingTime && (
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                        {post.readingTime}
                    </span>
                )}
            </div>
            <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">
                <Link href={`/posts/${post.slug}`}>
                    <span className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200">
                        {post.title}
                    </span>
                </Link>
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">{post.excerpt}</p>
            <div className="flex items-center justify-between mt-auto">
                <div className="flex space-x-2">
                    {post.tags &&
                        post.tags.map((tag) => (
                            <span
                                key={tag}
                                className="px-2 py-1 text-xs font-semibold text-blue-800 bg-blue-100 rounded-full dark:bg-blue-900 dark:text-blue-300"
                            >
                                {tag}
                            </span>
                        ))}
                </div>
                <Link href={`/posts/${post.slug}`}>
                    <span
                        data-testid={`read-more-${post.slug}`}
                        className="text-blue-600 dark:text-blue-400 hover:underline font-medium cursor-pointer"
                    >
                        Read more &rarr;
                    </span>
                </Link>
            </div>
        </article>
    )
}
