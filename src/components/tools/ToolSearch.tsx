import { useState } from "react";

export interface ToolCategory {
  value: string;
  label: string;
  icon: string;
}

export const TOOL_CATEGORIES: ToolCategory[] = [
  { value: "pdf", label: "PDF", icon: "file" },
  { value: "image", label: "Image", icon: "image" },
  { value: "developer", label: "Developer", icon: "code" },
  { value: "text", label: "Text", icon: "text" },
  { value: "seo", label: "SEO", icon: "trending-up" },
  { value: "calculators", label: "Calculators", icon: "calculator" },
  { value: "business", label: "Business", icon: "folder" },
  { value: "qr", label: "QR", icon: "qr-code" },
  { value: "converters", label: "Converters", icon: "swap-horizontal" },
];

export function ToolSearch() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = (e.currentTarget as HTMLFormElement).querySelector(
      "input"
    )?.value || "";
    setSearchQuery(query);
    // Navigate to search results or tool
    if (query.trim()) {
      const lowerQuery = query.toLowerCase();
      if (lowerQuery.includes("pdf") || lowerQuery.includes("compress")) {
        // navigate to PDF compressor
      } else if (lowerQuery.includes("json") || lowerQuery.includes("format")) {
        // navigate to JSON formatter
      } else if (lowerQuery.includes("image") || lowerQuery.includes("compress")) {
        // navigate to image compressor
      } else if (lowerQuery.includes("qrcode") || lowerQuery.includes("qr")) {
        // navigate to QR generator
      } else if (lowerQuery.includes("invoice") || lowerQuery.includes("billing")) {
        // navigate to invoice generator
      } else if (lowerQuery.includes("emi") || lowerQuery.includes("loan")) {
        // navigate to EMI calculator
      }
    }
  };

  return (
    <section className="bg-white border-y border-gray-200 dark:bg-gray-900 py-6">
      <div className="max-w-7xl mx-auto px-4">
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4 max-w-2xl">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tools... (PDF compressor, JSON formatter, Image resize, QR generator, EMI calculator)"
            className="flex-1 rounded-l-lg border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-primary-600 focus:outline-none px-3 py-2 transition-colors"
            aria-label="Search tools"
          />
          <button
            type="submit"
            className="rounded-r-lg bg-primary-600 text-white px-4 py-2 hover:bg-primary-700 transition-colors disabled:opacity-50"
            disabled={!searchQuery.trim()}
          >
            Search
          </button>
        </form>

        <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
          {TOOL_CATEGORIES.map((category) => (
            <button
              key={category.value}
              onClick={() => setSelectedCategory(category.value)}
              className={`
                px-3 py-1 rounded-full border ${
                  selectedCategory === category.value
                    ? "bg-primary-600 text-white"
                    : "border-gray-300 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600"
                }
              `}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}