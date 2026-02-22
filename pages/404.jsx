import Layout from '@/components/Layout'
import Link from 'next/link'

export default function Custom404() {
    return (
        <Layout>
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
                <h1 className="text-6xl font-bold text-gray-900 dark:text-gray-100 mb-4">404</h1>
                <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300 mb-8" data-testid="not-found-message">
                    Oops! The page you are looking for does not exist.
                </h2>
                <Link href="/">
                    <button className="px-6 py-3 text-lg font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition">
                        Go back home
                    </button>
                </Link>
            </div>
        </Layout>
    )
}
