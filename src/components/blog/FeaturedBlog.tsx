export interface BlogArticle {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
}

const FEATURED_ARTICLES: BlogArticle[] = [
  {
    slug: "how-to-compress-pdf-online",
    title: "How to Compress PDF Online",
    category: "PDF",
    excerpt:
      "Learn the easiest way to compress PDF files online for free. Reduce PDF size without losing quality and share via email instantly.",
  },
  {
    slug: "how-to-reduce-image-file-size",
    title: "How to Reduce Image File Size",
    category: "Image",
    excerpt:
      "Compress JPG and PNG images online without quality loss. Resize images for web and social media in seconds.",
  },
  {
    slug: "how-to-format-json-online",
    title: "How to Format JSON Online",
    category: "Developer",
    excerpt:
      "Format and validate JSON data with our online JSON formatter. Prettify, validate, and minify JSON instantly.",
  },
];

export function FeaturedBlog() {
  return (
    <section className="bg-white dark:bg-gray-900 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Featured Guides
          </h2>
          <p className="text-gray-600 dark:text-gray-300">
            Helpful how-to articles for common online tasks
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURED_ARTICLES.map((article) => (
            <div
              key={article.slug}
              className="group rounded-lg overflow-hidden hover:shadow-lg hover:transition-shadow duration-300"
            >
              <div
                className="
                  rounded-t-lg
                  h-48
                  bg-gradient-to-b from-gray-100 to-gray-200
                  dark:bg-gray-800/30
                  flex items-center justify-center
                "
              >
                <span className="text-gray-500 dark:text-gray-400">
                  {article.category}
                </span>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 group-hover:underline group-hover:text-primary-600 transition-colors">
                  {article.title}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">
                  {article.excerpt}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}