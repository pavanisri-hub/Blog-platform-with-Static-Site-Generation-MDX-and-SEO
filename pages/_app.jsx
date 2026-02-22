import '@/styles/globals.css'
import { DefaultSeo } from 'next-seo'
import Head from 'next/head'
import { ThemeProvider } from 'next-themes'

export default function App({ Component, pageProps }) {
    return (
        <ThemeProvider attribute="class" enableSystem={true} defaultTheme="system">
            <Head>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
            </Head>
            <DefaultSeo
                defaultTitle="Next.js Blog Platform"
                titleTemplate="%s | Next.js Blog Platform"
                description="A production-ready Next.js Blog Platform using SSG and MDX."
                openGraph={{
                    type: 'website',
                    locale: 'en_IE',
                    site_name: 'Next.js Blog Platform',
                }}
                twitter={{
                    handle: '@handle',
                    site: '@site',
                    cardType: 'summary_large_image',
                }}
            />
            <Component {...pageProps} />
        </ThemeProvider>
    )
}
