import Layout from '@/components/Layout'
import PostCard from '@/components/PostCard'
import Pagination from '@/components/Pagination'
import { getAllPosts } from '@/lib/mdx'
import Head from 'next/head'

const POSTS_PER_PAGE = 10

export default function BlogList({ posts, totalPages }) {
    return (
        <Layout>
            <Head>
                <title>Blog</title>
                <meta name="description" content="Browse all our latest posts and insights." />
                <meta property="og:title" content="Blog" />
                <meta property="og:description" content="Browse all our latest posts and insights." />
                <meta name="twitter:card" content="summary_large_image" />
            </Head>
            <div className="space-y-8">
                <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-gray-100 mb-8">
                    All Posts
                </h1>
                <div data-testid="post-list" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {posts.map((post) => (
                        <PostCard key={post.slug} post={post} />
                    ))}
                </div>
                {totalPages > 1 && <Pagination currentPage={1} totalPages={totalPages} />}
            </div>
        </Layout>
    )
}

export async function getStaticProps() {
    const allPosts = getAllPosts(['title', 'date', 'slug', 'author', 'tags', 'excerpt', 'readingTime'])
    const totalPages = Math.ceil(allPosts.length / POSTS_PER_PAGE)
    const posts = allPosts.slice(0, POSTS_PER_PAGE)

    return {
        props: {
            posts,
            totalPages,
        },
    }
}
