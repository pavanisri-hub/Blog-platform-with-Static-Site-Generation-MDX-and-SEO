import { MDXRemote } from 'next-mdx-remote'
import { serialize } from 'next-mdx-remote/serialize'
import Image from 'next/image'
import Head from 'next/head'

import Layout from '@/components/Layout'
import { getPostBySlug, getAllPosts } from '@/lib/mdx'
import { useEffect } from 'react'
import Prism from 'prismjs'
import 'prismjs/themes/prism-tomorrow.css' // Import prism theme

const components = {
    img: (props) => (
        <div className="relative w-full h-64 my-8 md:h-96">
            <Image
                {...props}
                layout="fill"
                objectFit="cover"
                className="rounded-lg"
                data-testid="optimized-image"
                alt={props.alt || 'Blog Image'}
            />
        </div>
    ),
    pre: (props) => (
        <pre {...props} data-testid="code-block" className="rounded-lg shadow-lg overflow-x-auto my-4 p-4 bg-gray-900 text-white text-sm" />
    ),
    h1: (props) => <h1 {...props} className="text-3xl font-bold mt-8 mb-4 dark:text-gray-100" />,
    h2: (props) => <h2 {...props} className="text-2xl font-bold mt-8 mb-4 dark:text-gray-100" />,
    h3: (props) => <h3 {...props} className="text-xl font-bold mt-6 mb-3 dark:text-gray-100" />,
    p: (props) => <p {...props} className="my-4 text-gray-800 dark:text-gray-200 leading-relaxed" />,
    ul: (props) => <ul {...props} className="list-disc list-inside my-4 text-gray-800 dark:text-gray-200" />,
    a: (props) => <a {...props} className="text-blue-600 dark:text-blue-400 hover:underline" />,
}

export default function Post({ frontmatter, mdxSource }) {
    useEffect(() => {
        Prism.highlightAll()
    }, [mdxSource])

    const seoTitle = frontmatter.title
    const seoDescription = frontmatter.excerpt || `Read more about ${frontmatter.title}`

    return (
        <Layout>
            <Head>
                <title>{seoTitle}</title>
                <meta name="description" content={seoDescription} />
                <meta property="og:title" content={seoTitle} />
                <meta property="og:description" content={seoDescription} />
                <meta name="twitter:card" content="summary_large_image" />
            </Head>

            <article data-testid="blog-post" className="max-w-3xl mx-auto prose dark:prose-invert lg:prose-xl">
                <header className="mb-10 text-center">
                    <h1 data-testid="post-title" className="text-4xl font-black md:text-5xl tracking-tight mb-4 text-gray-900 dark:text-white">
                        {frontmatter.title}
                    </h1>
                    <div className="flex justify-center items-center space-x-4 text-gray-500 dark:text-gray-400 font-medium">
                        <span>
                            {new Date(frontmatter.date).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric',
                            })}
                        </span>
                        <span>&bull;</span>
                        <span data-testid="reading-time">{frontmatter.readingTime}</span>
                    </div>
                </header>

                <div data-testid="post-content" className="mt-8 text-lg">
                    <MDXRemote {...mdxSource} components={components} />
                </div>
            </article>
        </Layout>
    )
}

export async function getStaticPaths() {
    const posts = getAllPosts(['slug'])

    return {
        paths: posts.map((post) => {
            return {
                params: {
                    slug: post.slug,
                },
            }
        }),
        fallback: false,
    }
}

export async function getStaticProps({ params }) {
    const post = getPostBySlug(params.slug, [
        'title',
        'date',
        'slug',
        'author',
        'content',
        'tags',
        'excerpt',
        'readingTime'
    ])

    const mdxSource = await serialize(post.content)

    return {
        props: {
            frontmatter: {
                title: post.title,
                date: post.date,
                slug: post.slug,
                author: post.author || null,
                tags: post.tags || [],
                excerpt: post.excerpt || null,
                readingTime: post.readingTime || null,
            },
            mdxSource,
        },
    }
}
