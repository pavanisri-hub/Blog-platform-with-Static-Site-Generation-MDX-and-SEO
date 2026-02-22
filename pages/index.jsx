import Layout from '@/components/Layout'
import PostCard from '@/components/PostCard'
import { getAllPosts } from '@/lib/mdx'
import Head from 'next/head'

export default function Home({ posts }) {
    return (
        <Layout>
            <Head>
                <title>Home</title>
                <meta name="description" content="Welcome to the Next.js Blog Platform homepage." />
                <meta property="og:title" content="Home" />
                <meta property="og:description" content="Welcome to the Next.js Blog Platform homepage." />
                <meta name="twitter:card" content="summary_large_image" />
            </Head>
            <div className="space-y-8">
                <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-gray-100">
                    Recent Posts
                </h1>
                <div data-testid="post-list" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {posts.map((post) => (
                        <PostCard key={post.slug} post={post} />
                    ))}
                </div>
            </div>
        </Layout>
    )
}

export async function getStaticProps() {
    const posts = getAllPosts(['title', 'date', 'slug', 'author', 'tags', 'excerpt', 'readingTime'])
    // Recent 6 posts
    const recentPosts = posts.slice(0, 6)

    return {
        props: {
            posts: recentPosts,
        },
    }
}
