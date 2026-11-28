import { ToolCategory } from "@/components/tools/ToolSearch";

export const CATEGORIES = [
  { value: "pdf", label: "PDF Tools", count: "15+" },
  { value: "image", label: "Image Tools", count: "10+" },
  { value: "developer", label: "Developer Tools", count: "8+" },
  { value: "text", label: "Text Tools", count: "6+" },
  { value: "seo", label: "SEO Tools", count: "5+" },
  { value: "calculators", label: "Calculators", count: "5+" },
  { value: "business", label: "Business Tools", count: "4+" },
  { value: "qr", label: "QR & Barcode", count: "3+" },
  { value: "converters", label: "File Converters", count: "6+" },
];

export function Categories() {
  return (
    <section className="bg-white dark:bg-gray-900 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Tool Categories
          </h2>
          <p className="text-gray-600 dark:text-gray-300">
            Organized tools to help you work faster
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {CATEGORIES.map((category) => (
            <a
              key={category.value}
              href={`/tools/${category.value}`}
              className="
                rounded-lg border border-gray-300 dark:border-gray-600
                p-3 text-center hover:bg-gray-100 dark:hover:bg-gray-700
                transition-colors group
              "
            >
              <div className="w-6 h-6 mx-auto mb-2 flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-gray-600 dark:text-gray-300 group-hover:text-primary-600 transition-colors"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    className="stroke-width-2"
                    d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.57l-6.18 3.21L2 12.27l6.9-1.02L12 2z"
                  />
                </svg>
              </div>
              <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100 group-hover:text-primary-600 transition-colors">
                {category.label} {category.count}
              </h3>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}