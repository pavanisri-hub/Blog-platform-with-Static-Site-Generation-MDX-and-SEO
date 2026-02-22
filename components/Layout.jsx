import Link from 'next/link'
import ThemeToggle from './ThemeToggle'

export default function Layout({ children }) {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <header className="flex items-center justify-between py-10">
                <div>
                    <Link href="/">
                        <span className="text-2xl font-bold cursor-pointer">Blog Platform</span>
                    </Link>
                </div>
                <div className="flex items-center space-x-6">
                    <Link href="/blog">
                        <span className="font-medium text-gray-900 dark:text-gray-100 cursor-pointer">Blog</span>
                    </Link>
                    <ThemeToggle />
                </div>
            </header>
            <main className="mb-auto">{children}</main>
            <footer className="flex flex-col items-center justify-center py-10">
                <div className="flex space-x-4 mb-2">
                    <span className="text-gray-500">© {new Date().getFullYear()} Blog Platform. All rights reserved.</span>
                </div>
            </footer>
        </div>
    )
}
