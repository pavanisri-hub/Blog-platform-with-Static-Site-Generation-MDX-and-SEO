# Next.js SSG Blog Platform with MDX & SEO

A high-performance, statically generated blog platform built with Next.js, featuring MDX for content management, modern styling with Tailwind CSS, and comprehensive SEO optimization.

This project was built to provide a blazing-fast, content-driven site that prioritizes performance, search engine visibility, and developer experience. By leveraging Next.js Static Site Generation (SSG), the application serves fully rendered HTML pages instantly, minimizing client-side rendering delays and creating a seamless reading experience.

## Tech Stack

- **Next.js (14)**: The core React framework used for routing, static site generation (SSG), and overall application architecture.
- **React (18)**: UI library for building interactive, component-based interfaces.
- **Node.js**: The underlying JavaScript runtime environment.
- **Tailwind CSS**: A utility-first CSS framework for rapid UI development and responsive design.
- **MDX (`next-mdx-remote`)**: Allows writing JSX directly inside Markdown files, enabling rich, interactive blog posts.
- **Prism.js**: Provides beautiful and accurate syntax highlighting for code blocks within blog posts.
- **Docker & Docker Compose**: Containerizes the application to ensure consistent environments across development and production, simplifying deployment.
- **`gray-matter`**: Parses the YAML frontmatter from `.mdx` files to extract metadata (title, date, tags, etc.).
- **`next-seo`**: Manages SEO meta tags dynamically for each page.
- **`reading-time`**: Calculates the estimated reading time for each blog post based on its content.

## Features

- **Static Site Generation (SSG)**: Pre-renders pages at build time for maximum performance and faster page loads.
- **MDX-based blog posts**: Write content in Markdown but include React components seamlessly.
- **Dynamic routing for posts**: Generates distinct pages automatically for each `.mdx` file in the `posts/` directory.
- **Pagination for blog listing**: Handles large amounts of content gracefully by breaking blog lists into manageable chunks.
- **Syntax highlighted code blocks**: Beautifully styles code snippets in various languages using Prism.js.
- **Image optimization using `next/image`**: Automatically serves correctly sized and optimized images.
- **SEO meta tags**: Automatically injects Open Graph, Twitter Cards, and canonical URLs for every page.
- **Sitemap and RSS feed generation**: Automatically generates `sitemap.xml` and `rss.xml` during the build process to aid search engines and subscribers.
- **Light/Dark theme toggle**: Allows users to switch seamlessly between a light and dark interface.
- **Custom 404 page**: Provides a branded "Not Found" experience for invalid routes.
- **Fully Dockerized setup**: Runs flawlessly in production or locally with a single `docker-compose up` command.

## Project Structure

```text
/
├── components/          # Reusable UI components (Layout, Header, PostCard, ThemeToggle, etc.)
├── lib/                 # Utility functions (e.g., parsing MDX, reading files, pagination logic)
├── node_modules/        # Project dependencies
├── pages/               # Next.js file-based routing
│   ├── _app.js          # Custom App component for global styles and theme provider
│   ├── _document.js     # Custom document for HTML structures and lang tags
│   ├── 404.js           # Custom 404 Error page
│   ├── index.js         # Homepage (paginated blog post list)
│   └── posts/
│       └── [slug].js    # Dynamic route for rendering individual blog posts
├── posts/               # The content directory – all `.mdx` files reside here
├── public/              # Static assets (images, favicon, plus the generated sitemap and RSS feeds)
├── scripts/             # Node.js scripts (like `generate-rss-sitemap.js` run during build)
├── styles/              # Global CSS files, Tailwind directives, and Prism.js themes
├── .env.example         # Example environment variables
├── docker-compose.yml   # Defines the multi-container Docker applications
├── Dockerfile           # Instructions to build the production Docker image
├── package.json         # Project metadata, dependencies, and NPM scripts
└── tailwind.config.js   # Tailwind CSS customization and configuration
```
**Important Folders/Files**:
- **`pages/`**: Next.js automatically creates routes based on this folder. `pages/posts/[slug].js` is responsible for fetching the specific MDX file and generating it statically.
- **`posts/`**: This is exactly where content authors create new `.mdx` files.
- **`components/`**: Houses the visual building blocks of the platform, promoting code reusability.
- **`lib/`**: Contains the critical data-fetching functions (e.g., `getAllPosts`, `getPostBySlug`) that power the SSG process.
- **`Dockerfile` & `docker-compose.yml`**: Defines how the Next.js app is packaged into an isolated, reproducible container environment.

## Content Management (MDX)

Blog posts are authored using `.mdx` files placed securely in the `posts/` directory. MDX is an extension of Markdown that supports importing and using React components interactively within the content format.

### Frontmatter

Each `.mdx` file requires a YAML block (frontmatter) at the very top. This metadata is parsed using `gray-matter`:

```yaml
---
title: "Understanding Next.js SSG"
date: "2023-11-01"
author: "Jane Doe"
tags: ["Next.js", "React", "Performance"]
excerpt: "A deep dive into how Static Site Generation works in Next.js 14."
coverImage: "/images/nextjs-cover.jpg"
---
```
- `title`, `date`, `author`: Core details displayed on the blog listing and post header.
- `tags`: Used for categorizing and filtering content.
- `excerpt`: A brief summary shown on index and pagination pages.
- `coverImage`: A path to an image situated in the `public/` directory for visual flair.

### Parsing and Rendering

During the build phase (SSG), `lib` functions read the file system, parse these frontmatter fields to populate structural data, and utilize `next-mdx-remote` to safely convert the remaining markdown body into HTML inside the `pages/posts/[slug].js` route.

## SEO Implementation

Search Engine Optimization (SEO) is a primary focus of this build, handled heavily by `next-seo`.
- **Meta tags per page**: Every unique route, including dynamic blog posts, injects specific title and description tags relevant to its context.
- **Open Graph & Twitter cards**: Custom OG and Twitter tags ensure that sharing links on platforms like X (Twitter), LinkedIn, and Facebook results in visually appealing preview cards containing the post's title, description, and cover image.
- **Sitemap generation**: The `scripts/generate-rss-sitemap.js` runs automatically. It crawls content and generates a standard `sitemap.xml` in the `public/` directory, signaling to web crawlers exactly where new content lives.
- **RSS feed generation**: Similarly, it compiles `rss.xml`, allowing users to subscribe to updates using RSS feed readers.

**Benefits**: These optimizations guarantee higher visibility on search engines, improving organic traffic and user engagement when content is shared rapidly across social networks.

## Docker Setup

The project is fully containerized for simplified and robust production deployments.

- **`Dockerfile`**: Outlines the steps to create an optimized production image. It utilizes a multi-stage build structure (commonly using Node Alpine), installs dependencies, runs the build process (which statically generates the pages and SEO assets), and finally serves the platform via a lightweight Node instance.
- **`docker-compose.yml`**: Orchestrates the container runtime environment. It maps host port `3000` to the container port `3000`, defines environment variables organically, and establishes an active container healthcheck.

### Running with Docker

You can instantly spin up the production-ready instance mapped to port 3000:
```bash
docker-compose up --build
```
**Access**: Open your browser and navigate to `http://localhost:3000`.

**Healthcheck**: The `docker-compose.yml` includes an integrated `curl`-based healthcheck that continuously pings `http://localhost:3000` to ensure the Next.js server is actively routing requests and has not crashed.

## Environment Variables

An example configuration is provided in `.env.example`. You should copy this to a `.env` file before running locally.

**.env.example**
```env
PORT=3000
BASE_URL=http://localhost:3000
```
- `PORT`: Specifies which port the Node/Next server should bind to.
- `BASE_URL`: Defines the root domain utilized primarily for absolute URLs inside the `sitemap.xml` and `rss.xml` generation scripts.

## How to Run the Project (Step-by-Step)

### Option A: Complete Dockerized Run (Recommended)

1. **Clone the repo**
   ```bash
   git clone https://github.com/Saimanikantakoppireddy/Blog-Platform.git
   cd blog-platform
   ```
2. **Set up Environment Variables (Optional but recommended)**
   ```bash
   cp .env.example .env
   ```
3. **Start with Docker**
   ```bash
   docker-compose up --build
   ```
4. **Access Application**
   Open your browser and jump to `http://localhost:3000`.

### Option B: Local Development Run

Ideal for modifying components or creating content:
1. **Clone the repo**
   ```bash
   git clone https://github.com/Saimanikantakoppireddy/Blog-Platform.git
   cd blog-platform
   ```
2. **Install dependencies**
   ```bash
   npm install
   ```
3. **Start the development server**
   ```bash
   npm run dev
   ```
4. **Access Application**: Navigate to `http://localhost:3000`. Hot module reloading is enabled.

## Build & Production

To generate the fully standalone static build without Docker:

```bash
npm run build
npm run start
```

- **`npm run build`**: Executes the Next.js build. Crucially, before Next compiles, this script also triggers the custom `generate-rss-sitemap.js` hook (defined in `package.json`), guaranteeing the `sitemap.xml` and `rss.xml` are freshly built based on the latest `.mdx` files. The site is then fully statically generated (SSG).
- **`npm run start`**: Boots up a lightweight Node.js server to serve the highly optimized production build output from the `.next` directory.

## Testing & Verification

If required, ensure everything runs properly utilizing these manual verification steps once deployed locally or via Docker:

1. **Verify Homepage loads**: `http://localhost:3000` should render the recent blog posts immediately.
2. **Verify Blog pages load**: Click any post. Ensure content, syntax highlighting, and estimated reading time are visible.
3. **Verify Pagination works**: Ensure the Next/Previous buttons at the bottom of the homepage successfully retrieve the next batch of posts.
4. **Verify SEO Assets**: Navigate to `http://localhost:3000/sitemap.xml` and `http://localhost:3000/rss.xml` to confirm they strictly exist and reflect the live server base URL.
5. **Check Container Health**: If running Docker, open a separate terminal and run `docker ps`. Under the `STATUS` column, it should denote the container as `(healthy)`.

## Design & Architectural Decisions

- **Why SSG over SSR?**: For a blog platform, content changes infrequently compared to a highly dynamic dashboard. Static Site Generation builds raw HTML files beforehand. These files can be cached instantly by a CDN globally, supplying peak performance, lower server compute costs, and the fastest possible Time To First Byte (TTFB).
- **Why MDX?**: Standard markdown limits complex layouts. MDX grants the simplicity of write-and-publish markdown while allowing content writers to inject rich React components directly into the text workflow.
- **Why Docker?**: Docker entirely eliminates the "it works on my machine" paradigm by packaging the app, its node version runtime, and its dependencies into an immutable artifact. It's production-ready immediately for standard container hosting paradigms.
- **Focus**: The overarching goal of these architectural choices revolves around **Performance** (SSG + `next/image`), **SEO** (`next-seo` + semantic routing), and strict **Maintainability** (React components and complete containerization).

## Future Improvements

While this is a robust foundational setup, several future capabilities could be seamlessly integrated to level-up the platform:
- **Search feature**: Integrate an Algolia or localized `lunr.js` search bar to rapidly scan through post content.
- **Categories/Tags pages**: Extend dynamic routing to generate `pages/tags/[tag].js` to filter posts by specific tags automatically.
- **CMS integration**: Connect a headless CMS (like Sanity, Strapi, or Contentful) to replace local file `.mdx` creation for non-developer content authors.
- **ISR (Incremental Static Regeneration)**: For vastly scaled blogs, enable ISR to generate new blog posts dynamically without continuously rebuilding the entire monolithic site.
