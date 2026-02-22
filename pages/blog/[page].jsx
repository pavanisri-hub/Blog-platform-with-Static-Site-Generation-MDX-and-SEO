import Layout from '@/components/Layout'
import PostCard from '@/components/PostCard'
import Pagination from '@/components/Pagination'
import { getAllPosts } from '@/lib/mdx'
import Head from 'next/head'

const POSTS_PER_PAGE = 10

export default function BlogPage({ posts, currentPage, totalPages }) {
    return (
        <Layout>
            <Head>
                <title>{`Blog - Page ${currentPage}`}</title>
                <meta name="description" content={`Browse our collection of posts on Page ${currentPage}.`} />
                <meta property="og:title" content={`Blog - Page ${currentPage}`} />
                <meta property="og:description" content={`Browse our collection of posts on Page ${currentPage}.`} />
                <meta name="twitter:card" content="summary_large_image" />
            </Head>
            <div className="space-y-8">
                <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-gray-100 mb-8">
                    All Posts - Page {currentPage}
                </h1>
                <div data-testid="post-list" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {posts.map((post) => (
                        <PostCard key={post.slug} post={post} />
                    ))}
                </div>
                {totalPages > 1 && <Pagination currentPage={currentPage} totalPages={totalPages} />}
            </div>
        </Layout>
    )
}

export async function getStaticPaths() {
    const allPosts = getAllPosts(['slug'])
    const totalPages = Math.ceil(allPosts.length / POSTS_PER_PAGE)

    const paths = []
    // Start from page 2 because page 1 is handled by index.js
    for (let i = 2; i <= totalPages; i++) {
        paths.push({ params: { page: i.toString() } })
    }

    return {
        paths,
        fallback: false,
    }
}

export async function getStaticProps({ params }) {
    const page = parseInt(params.page, 10)
    const allPosts = getAllPosts(['title', 'date', 'slug', 'author', 'tags', 'excerpt', 'readingTime'])
    const totalPages = Math.ceil(allPosts.length / POSTS_PER_PAGE)

    const startIndex = (page - 1) * POSTS_PER_PAGE
    const posts = allPosts.slice(startIndex, startIndex + POSTS_PER_PAGE)

    return {
        props: {
            posts,
            currentPage: page,
            totalPages,
        },
    }
}
