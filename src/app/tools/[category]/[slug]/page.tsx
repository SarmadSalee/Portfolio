import { Tool } from "@/data/tools";
import { useRouter, useSearchParams } from "next/navigation";
import { PDF_TOOLS, IMAGE_TOOLS, DEV_TOOLS, TEXT_TOOLS, SEO_TOOLS, CALCULATORS, QR_TOOLS, CONVERTER_TOOLS } from "@/data/tools";

interface ToolPageProps {
  params: { category: string; slug: string };
}

function getToolsByCategory(category: string): Tool[] {
  const toolsMap: { [key: string]: Tool[] } = {
    pdf: PDF_TOOLS,
    image: IMAGE_TOOLS,
    developer: DEV_TOOLS,
    text: TEXT_TOOLS,
    seo: SEO_TOOLS,
    calculators: CALCULATORS,
    qr: QR_TOOLS,
    converters: CONVERTER_TOOLS,
  };
  return toolsMap[category] || [];
}

function findTool(category: string, slug: string): Tool | undefined {
  const tools = getToolsByCategory(category);
  return tools.find((tool) => tool.slug === slug);
}

export function ToolPage({ params }: ToolPageProps) {
  const category = params.category;
  const slug = params.slug;
  const tool = findTool(category, slug);

  if (!tool) {
    return (
      <div className="p-8 text-center">
        <h1 className="text-2xl font-bold">Tool Not Found</h1>
        <p className="text-gray-600">The tool you're looking for doesn't exist.</p>
      </div>
    );
  }

  // Generate SEO metadata based on tool
  const toolTitles: { [key: string]: { title: string; description: string } } = {
    "pdf-compressor": {
      title: "PDF Compressor Online - Compress PDF Files Free",
      description: "Compress PDF files online for free. Reduce PDF size without losing quality using ToolNova's PDF compressor.",
    },
    "pdf-merger": {
      title: "PDF Merger Online - Combine PDF Files Free",
      description: "Merge multiple PDF files into one online for free. Combine PDF documents quickly and easily.",
    },
    "pdf-splitter": {
      title: "PDF Splitter Online - Extract PDF Pages",
      description: "Split PDF pages online for free. Extract specific pages from a PDF document.",
    },
    "pdf-to-jpg": {
      title: "PDF to JPG Converter - Convert PDF to Image",
      description: "Convert PDF pages to JPG images online for free. High quality PDF to image conversion.",
    },
    "jpg-to-pdf": {
      title: "JPG to PDF Converter - Image to PDF",
      description: "Convert JPG images to PDF online for free. Create PDF from image files instantly.",
    },
    "image-compressor": {
      title: "Image Compressor Online - Compress JPG & PNG",
      description: "Compress JPG and PNG images online without losing quality. Reduce image file size instantly.",
    },
    "image-resizer": {
      title: "Image Resizer Online - Resize Images Free",
      description: "Resize images online for free. Change image dimensions and file size easily.",
    },
    "jpg-to-png": {
      title: "JPG to PNG Converter - Convert JPG to PNG",
      description: "Convert JPG images to PNG online for free. High quality image format conversion.",
    },
    "png-to-jpg": {
      title: "PNG to JPG Converter - Convert PNG to JPG",
      description: "Convert PNG images to JPG online for free. Convert picture format instantly.",
    },
    "webp-to-jpg": {
      title: "WebP to JPG Converter - Convert WebP to JPG",
      description: "Convert WebP images to JPG online for free. Modern format to standard image conversion.",
    },
    "json-formatter": {
      title: "JSON Formatter Online - Format & Beautify JSON",
      description: "Format and beautify JSON data online for free. Prettify, validate, and minify JSON instantly.",
    },
    "json-minifier": {
      title: "JSON Minifier Online - Minify JSON",
      description: "Minify JSON data online to reduce file size. Compress JSON for faster loading and storage.",
    },
    "jwt-decoder": {
      title: "JWT Decoder Online - Decode JSON Web Tokens",
      description: "Decode and verify JWT tokens online for free. View JWT payload and header information.",
    },
    "uuid-generator": {
      title: "UUID Generator Online - Generate UUIDs & GUIDs",
      description: "Generate UUIDs and GUIDs online for free. Create unique identifiers for projects and databases.",
    },
    "base64-encoder": {
      title: "Base64 Encoder Online - Encode & Decode Base64",
      description: "Encode and decode Base64 data online for free. Convert text to Base64 and vice versa.",
    },
    "word-counter": {
      title: "Word Counter Online - Count Words & Characters",
      description: "Count words and characters in text online for free. Track your writing length easily.",
    },
    "character-counter": {
      title: "Character Counter Online - Count Characters",
      description: "Count characters and paragraphs in text online for free. Track text length accurately.",
    },
    "case-converter": {
      title: "Case Converter Online - Change Text Case",
      description: "Convert text case online (uppercase, lowercase, title case). Transform your text instantly.",
    },
    "text-sorter": {
      title: "Text Sorter Online - Sort Text Alphabetically",
      description: "Sort text online alphabetically or remove duplicates. Organize your text quickly.",
    },
    "meta-tag-generator": {
      title: "Meta Tag Generator - SEO Meta Tags Generator",
      description: "Generate meta tags, title, and description for SEO. Create optimized meta tags for your website.",
    },
    "robots-txt-generator": {
      title: "Robots.txt Generator - Create robots.txt File",
      description: "Generate robots.txt file for your website. Control web crawler access and indexing.",
    },
    "sitemap-generator": {
      title: "Sitemap Generator - Generate XML Sitemap",
      description: "Generate XML sitemap for your website. Improve search engine crawling and indexing.",
    },
    "emi-calculator": {
      title: "EMI Calculator Online - Calculate Loan Payments",
      description: "Calculate EMI, loan interest, and payments online. Determine your monthly installment easily.",
    },
    "percentage-calculator": {
      title: "Percentage Calculator - Calculate Percentages",
      description: "Calculate percentages, discounts, and percentage changes. Solve math percentage problems instantly.",
    },
    "bmi-calculator": {
      title: "BMI Calculator Online - Calculate Body Mass Index",
      description: "Calculate Body Mass Index online for health tracking. Check BMI and health status instantly.",
    },
    "qr-generator": {
      title: "QR Code Generator Online - Free QR Code Maker",
      description: "Generate QR codes online for free. Create QR codes for URLs, text, and contact information.",
    },
    "wifi-qr-generator": {
      title: "Wi-Fi QR Code Generator - Share Network Password",
      description: "Generate Wi-Fi QR codes to share network credentials. Connect to Wi-Fi by scanning.",
    },
    "file-converter": {
      title: "File Converter Online - Change File Format",
      description: "Convert between different file formats online. Change file extension and convert formats easily.",
    },
    "jpg-converter": {
      title: "JPG Converter - Convert JPG to PNG/WebP",
      description: "Convert JPG to PNG, WebP, or other formats online. Image format conversion made easy.",
    },
    "png-converter": {
      title: "PNG Converter - Convert PNG to JPG/WebP",
      description: "Convert PNG to JPG, WebP, or other formats online. Picture format conversion instantly.",
    },
  };

  const titleInfo = toolTitles[slug];
  const pageTitle = titleInfo
    ? `${titleInfo.title} | ToolNova`
    : `${tool.title} | ToolNova`;

  const pageDescription = titleInfo
    ? titleInfo.description
    : `${tool.description} Use ${tool.title} online for free.`;

  // Build related tools
  const allTools = [...PDF_TOOLS, ...IMAGE_TOOLS, ...DEV_TOOLS, ...TEXT_TOOLS, ...SEO_TOOLS, ...CALCULATORS, ...QR_TOOLS, ...CONVERTER_TOOLS];
  const relatedTools = allTools
    .filter((t) => t.category === tool.category && t.id !== tool.id)
    .slice(0, 4);

  return (
    <div className="bg-white dark:bg-gray-900">
      {/* SEO Metadata injected via layout */}
      
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-6 mb-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                  {tool.title}
                </h1>
                <p className="text-gray-600 dark:text-gray-300 mt-1">
                  {tool.description}
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <svg
                  className="w-6 h-6 text-primary-600 dark:text-primary-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    className="stroke-width-2"
                    d="M12 2v6m0 3v6m6-3h-6m4 6v6m6-3h-6M2 12h6m-6 4h6m4-6v6m-6-3h6m3.6-3.6l.708.708M7.5 7.5l.708.708m12-12l-.708.708M18.5 7.5l-.708.708M9 10l.708.708m3 11l.708.708m2-8l-.708.708M11 11l.708.708m0-11l.708.708"
                  />
                </svg>
                <span className="text-gray-500 dark:text-gray-400">
                  {relatedTools.length} related tools
                </span>
              </div>
            </div>
          </div>

          {/* Tool Interface */}
          <div className="bg-white dark:bg-gray-900 rounded-lg overflow-hidden shadow-lg">
            <div className="h-64 bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
              <svg
                className="w-8 h-8 text-gray-500 dark:text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  className="stroke-width-2"
                  d="M12 2L2 7l10 5 10-5-10-5z"
                />
              </svg>
              <p className="text-gray-500">Tool interface would load here</p>
            </div>
            <div className="p-6">
              <h2 className="text-xl font-medium text-gray-900 dark:text-gray-100 mb-4">
                How to Use {tool.title}
              </h2>
              <ol className="list-decimal list-inside space-y-3 text-gray-600 dark:text-gray-300">
                <li>Open the tool above</li>
                <li>{tool.title} processes your file or text instantly</li>
                <li>Results are generated client-side in your browser</li>
                <li>No files are uploaded to any server</li>
              </ol>
              <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
                {tool.title} runs entirely in your browser — your data stays private.
              </p>
            </div>
          </div>

          {/* Related Tools */}
          {relatedTools.length > 0 && (
            <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
              <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                Related Tools
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {relatedTools.map((related) => (
                  <div
                    key={related.id}
                    className="group rounded-lg overflow-hidden hover:shadow-lg"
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
                        className="w-5 h-5 text-gray-500 dark:text-gray-400"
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
                    <div className="p-3">
                      <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100">
                        {related.title}
                      </h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2">
                        {related.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Blog Links */}
          {category === "pdf" && (
            <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
              <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                Helpful Guides
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Learn how to use {tool.title} effectively:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href="/blog/how-to-compress-pdf-online"
                  className="
                    rounded-md border border-primary-600 px-3 py-1.5 text-sm font-medium text-primary-600 dark:text-primary-500 hover:bg-primary-100 dark:hover:bg-primary-800 transition-colors
                  "
                >
                  How to Compress PDF Online
                </a>
                <a
                  href="/blog/how-to-reduce-pdf-size"
                  className="
                    rounded-md border border-primary-600 px-3 py-1.5 text-sm font-medium text-primary-600 dark:text-primary-500 hover:bg-primary-100 dark:hover:bg-primary-800 transition-colors
                  "
                >
                  How to Reduce PDF Size
                </a>
              </div>
            </div>
          )}
          {category === "image" && (
            <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
              <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                Helpful Guides
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Learn how to use {tool.title} effectively:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href="/blog/how-to-compress-images-online"
                  className="
                    rounded-md border border-primary-600 px-3 py-1.5 text-sm font-medium text-primary-600 dark:text-primary-500 hover:bg-primary-100 dark:hover:bg-primary-800 transition-colors
                  "
                >
                  How to Compress Images Online
                </a>
                <a
                  href="/blog/how-to-resize-an-image"
                  className="
                    rounded-md border border-primary-600 px-3 py-1.5 text-sm font-medium text-primary-600 dark:text-primary-500 hover:bg-primary-100 dark:hover:bg-primary-800 transition-colors
                  "
                >
                  How to Resize an Image
                </a>
              </div>
            </div>
          )}
          {category === "developer" && (
            <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
              <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                Helpful Guides
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Learn how to use {tool.title} effectively:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href="/blog/how-to-format-json-online"
                  className="
                    rounded-md border border-primary-600 px-3 py-1.5 text-sm font-medium text-primary-600 dark:text-primary-500 hover:bg-primary-100 dark:hover:bg-primary-800 transition-colors
                  "
                >
                  How to Format JSON Online
                </a>
                <a
                  href="/blog/how-to-decode-jwt"
                  className="
                    rounded-md border border-primary-600 px-3 py-1.5 text-sm font-medium text-primary-600 dark:text-primary-500 hover:bg-primary-100 dark:hover:bg-primary-800 transition-colors
                  "
                >
                  How to Decode a JWT
                </a>
              </div>
            </div>
          )}
          {category === "calculators" && (
            <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
              <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                Helpful Guides
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Learn how to use {tool.title} effectively:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href="/blog/how-to-calculate-emi"
                  className="
                    rounded-md border border-primary-600 px-3 py-1.5 text-sm font-medium text-primary-600 dark:text-primary-500 hover:bg-primary-100 dark:hover:bg-primary-800 transition-colors
                  "
                >
                  How to Calculate EMI
                </a>
                <a
                  href="/blog/how-to-calculate-percentage"
                  className="
                    rounded-md border border-primary-600 px-3 py-1.5 text-sm font-medium text-primary-600 dark:text-primary-500 hover:bg-primary-100 dark:hover:bg-primary-800 transition-colors
                  "
                >
                  How to Calculate Percentage
                </a>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}