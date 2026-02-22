import Link from 'next/link'

export default function Pagination({ currentPage, totalPages }) {
    return (
        <div data-testid="pagination" className="flex items-center justify-center space-x-4 my-8">
            {currentPage > 1 ? (
                <Link href={currentPage === 2 ? '/blog' : `/blog/${currentPage - 1}`}>
                    <button
                        data-testid="pagination-prev"
                        className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded hover:bg-blue-700 transition"
                    >
                        Previous
                    </button>
                </Link>
            ) : (
                <button
                    disabled
                    className="px-4 py-2 text-sm font-medium text-gray-400 bg-gray-200 rounded cursor-not-allowed dark:bg-gray-800 dark:text-gray-600"
                >
                    Previous
                </button>
            )}

            <div className="flex space-x-2">
                {Array.from({ length: totalPages }).map((_, i) => {
                    const page = i + 1;
                    const isCurrent = page === currentPage;
                    return (
                        <Link key={page} href={page === 1 ? '/blog' : `/blog/${page}`}>
                            <button
                                data-testid={`pagination-page-${page}`}
                                className={`px-4 py-2 text-sm font-medium rounded transition ${isCurrent
                                        ? 'bg-blue-600 text-white'
                                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
                                    }`}
                            >
                                {page}
                            </button>
                        </Link>
                    );
                })}
            </div>

            {currentPage < totalPages ? (
                <Link href={`/blog/${currentPage + 1}`}>
                    <button
                        data-testid="pagination-next"
                        className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded hover:bg-blue-700 transition"
                    >
                        Next
                    </button>
                </Link>
            ) : (
                <button
                    disabled
                    className="px-4 py-2 text-sm font-medium text-gray-400 bg-gray-200 rounded cursor-not-allowed dark:bg-gray-800 dark:text-gray-600"
                >
                    Next
                </button>
            )}
        </div>
    )
}
