import { Tool } from "@/data/tools";
import { PDF_TOOLS, IMAGE_TOOLS, DEV_TOOLS, TEXT_TOOLS, SEO_TOOLS, CALCULATORS, QR_TOOLS, CONVERTER_TOOLS } from "@/data/tools";
import { useRouter } from "next/navigation";

interface CategoryPageProps {
  params: { category: string };
}

export function ToolCategoryPage({ params }: CategoryPageProps) {
  const category = params.category;
  const router = useRouter();

  const categoryTools: { [key: string]: Tool[] } = {
    pdf: PDF_TOOLS,
    image: IMAGE_TOOLS,
    developer: DEV_TOOLS,
    text: TEXT_TOOLS,
    seo: SEO_TOOLS,
    calculators: CALCULATORS,
    qr: QR_TOOLS,
    converters: CONVERTER_TOOLS,
  };

  const tools = categoryTools[category] || [];

  if (!tools || tools.length === 0) {
    return (
      <div className="p-8 text-center">
        <h1 className="text-2xl font-bold">Tools Category</h1>
        <p className="text-gray-600">No tools found for this category.</p>
      </div>
    );
  }

  // Generate SEO metadata
  const categoryNames: { [key: string]: string } = {
    pdf: "PDF Compressor & Tools",
    image: "Image Compressor & Tools",
    developer: "Developer Tools & Utilities",
    text: "Text Tools & Editors",
    seo: "SEO Tools & Generators",
    calculators: "Online Calculators",
    qr: "QR Code Generator & Tools",
    converters: "File Converter Tools",
  };

  const pageTitle = categoryNames[category] || "ToolNova Tools";

  return (
    <div>
      <h1 className="hidden">{pageTitle}</h1>

      <section className="bg-white dark:bg-gray-900 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {pageTitle}
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mt-1">
              {tools.length} {pageTitle.toLowerCase()}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map((tool) => (
              <div
                key={tool.id}
                className="group rounded-lg overflow-hidden hover:shadow-lg hover:transition-shadow duration-300"
              >
                <div
                  className="
                    rounded-t-lg
                    h-48
                    bg-gray-100 dark:bg-gray-800
                    flex items-center justify-center
                  "
                >
                  <svg
                    className="w-6 h-6 text-gray-500 dark:text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      className="stroke-width-2"
                      d="M12 2L2 7l10 5 10-5-10-5z"
                    />
                  </svg>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">
                    {tool.title}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    {tool.description}
                  </p>
                  <a
                    href={`/tools/${category}/${tool.slug}`}
                    className="
                      mt-3 inline-flex items-center rounded-md border border-primary-600 px-3 py-1.5 text-sm font-medium text-primary-600 dark:text-primary-500 hover:bg-primary-100 dark:hover:bg-primary-800 transition-colors
                    "
                  >
                    Use Tool
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}