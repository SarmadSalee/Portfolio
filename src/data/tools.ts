export interface Tool {
  id: string;
  title: string;
  description: string;
  category: string;
  slug: string;
  tags: string[];
  icon: string;
  color: string;
}

// PDF Tools
export const PDF_TOOLS: Tool[] = [
  {
    id: "pdf-compressor",
    title: "PDF Compressor",
    description: "Compress PDF files online for free. Reduce PDF size without losing quality.",
    category: "pdf",
    slug: "pdf-compressor",
    tags: ["compress pdf", "reduce pdf size", "pdf size reducer"],
    icon: "file",
    color: "bg-red-500",
  },
  {
    id: "pdf-merger",
    title: "PDF Merger",
    description: "Merge multiple PDF files into one online for free.",
    category: "pdf",
    slug: "pdf-merger",
    tags: ["merge pdf", "combine pdf", "join pdf"],
    icon: "file",
    color: "bg-red-500",
  },
  {
    id: "pdf-splitter",
    title: "PDF Splitter",
    description: "Split PDF pages online for free. Extract specific pages from a PDF.",
    category: "pdf",
    slug: "pdf-splitter",
    tags: ["split pdf", "extract pdf pages", "pdf page extractor"],
    icon: "file",
    color: "bg-red-500",
  },
  {
    id: "pdf-to-jpg",
    title: "PDF to JPG",
    description: "Convert PDF pages to JPG images online for free.",
    category: "pdf",
    slug: "pdf-to-jpg",
    tags: ["pdf to jpg", "pdf converter", "pdf image conversion"],
    icon: "file",
    color: "bg-red-500",
  },
  {
    id: "jpg-to-pdf",
    title: "JPG to PDF",
    description: "Convert JPG images to PDF online for free.",
    category: "pdf",
    slug: "jpg-to-pdf",
    tags: ["jpg to pdf", "image to pdf", "convert jpg to pdf"],
    icon: "file",
    color: "bg-red-500",
  },
];

// Image Tools
export const IMAGE_TOOLS: Tool[] = [
  {
    id: "image-compressor",
    title: "Image Compressor",
    description: "Compress JPG and PNG images online without losing quality.",
    category: "image",
    slug: "image-compressor",
    tags: ["compress image", "compress jpg", "compress png", "reduce image size"],
    icon: "image",
    color: "bg-blue-500",
  },
  {
    id: "image-resizer",
    title: "Image Resizer",
    description: "Resize images online for free. Change image dimensions and file size.",
    category: "image",
    slug: "image-resizer",
    tags: ["resize image", "image size reducer", "change image dimensions"],
    icon: "image",
    color: "bg-blue-500",
  },
  {
    id: "jpg-to-png",
    title: "JPG to PNG",
    description: "Convert JPG images to PNG online for free.",
    category: "image",
    slug: "jpg-to-png",
    tags: ["jpg to png", "image converter", "convert jpg to png"],
    icon: "image",
    color: "bg-blue-500",
  },
  {
    id: "png-to-jpg",
    title: "PNG to JPG",
    description: "Convert PNG images to JPG online for free.",
    category: "image",
    slug: "png-to-jpg",
    tags: ["png to jpg", "image converter", "convert png to jpg"],
    icon: "image",
    color: "bg-blue-500",
  },
  {
    id: "webp-to-jpg",
    title: "WebP to JPG",
    description: "Convert WebP images to JPG online for free.",
    category: "image",
    slug: "webp-to-jpg",
    tags: ["webp to jpg", "image converter", "convert webp to jpg"],
    icon: "image",
    color: "bg-blue-500",
  },
];

// Developer Tools
export const DEV_TOOLS: Tool[] = [
  {
    id: "json-formatter",
    title: "JSON Formatter",
    description: "Format and beautify JSON data online for free.",
    category: "developer",
    slug: "json-formatter",
    tags: ["json formatter", "json beautifier", "json validator", "json prettifier"],
    icon: "code",
    color: "bg-green-500",
  },
  {
    id: "json-minifier",
    title: "JSON Minifier",
    description: "Minify JSON data online to reduce file size.",
    category: "developer",
    slug: "json-minifier",
    tags: ["json minifier", "minify json", "compress json"],
    icon: "code",
    color: "bg-green-500",
  },
  {
    id: "jwt-decoder",
    title: "JWT Decoder",
    description: "Decode and verify JWT tokens online for free.",
    category: "developer",
    slug: "jwt-decoder",
    tags: ["jwt decoder", "decode jwt", "jwt validator"],
    icon: "code",
    color: "bg-green-500",
  },
  {
    id: "uuid-generator",
    title: "UUID Generator",
    description: "Generate UUIDs and GUIDs online for free.",
    category: "developer",
    slug: "uuid-generator",
    tags: ["uuid generator", "uuid creator", "generate uuid"],
    icon: "corner",
    color: "bg-green-500",
  },
  {
    id: "base64-encoder",
    title: "Base64 Encoder",
    description: "Encode and decode Base64 data online for free.",
    category: "developer",
    slug: "base64-encoder",
    tags: ["base64 encoder", "base64 decoder", "encode base64"],
    icon: "code",
    color: "bg-green-500",
  },
];

// Text Tools
export const TEXT_TOOLS: Tool[] = [
  {
    id: "word-counter",
    title: "Word Counter",
    description: "Count words and characters in text online for free.",
    category: "text",
    slug: "word-counter",
    tags: ["word counter", "character counter", "count words"],
    icon: "letters",
    color: "bg-purple-500",
  },
  {
    id: "character-counter",
    title: "Character Counter",
    description: "Count characters and paragraphs in text online for free.",
    category: "text",
    slug: "character-counter",
    tags: ["character counter", "count characters", "text length"],
    icon: "letters",
    color: "bg-purple-500",
  },
  {
    id: "case-converter",
    title: "Case Converter",
    description: "Convert text case online (uppercase, lowercase, title case).",
    category: "text",
    slug: "case-converter",
    tags: ["case converter", "uppercase", "lowercase", "title case"],
    icon: "t",
    color: "bg-purple-500",
  },
  {
    id: "text-sorter",
    title: "Text Sorter",
    description: "Sort text online alphabetically or remove duplicates.",
    category: "text",
    slug: "text-sorter",
    tags: ["sort text", "remove duplicate lines", "text organizer"],
    icon: "sort-amount-up",
    color: "bg-purple-500",
  },
];

// SEO Tools
export const SEO_TOOLS: Tool[] = [
  {
    id: "meta-tag-generator",
    title: "Meta Tag Generator",
    description: "Generate meta tags, title, and description for SEO.",
    category: "seo",
    slug: "meta-tag-generator",
    tags: ["meta tag generator", "seo tags", "html meta tags"],
    icon: "tags",
    color: "bg-orange-500",
  },
  {
    id: "robots-txt-generator",
    title: "Robots.txt Generator",
    description: "Generate robots.txt file for your website.",
    category: "seo",
    slug: "robots-txt-generator",
    tags: ["robots.txt generator", "web crawler directives"],
    icon: "code-2",
    color: "bg-orange-500",
  },
  {
    id: "sitemap-generator",
    title: "Sitemap Generator",
    description: "Generate XML sitemap for your website.",
    category: "seo",
    slug: "sitemap-generator",
    tags: ["sitemap generator", "xml sitemap", "seo sitemap"],
    icon: "grid",
    color: "bg-orange-500",
  },
];

// Business Calculators
export const CALCULATORS: Tool[] = [
  {
    id: "emi-calculator",
    title: "EMI Calculator",
    description: "Calculate EMI, loan interest, and payments online.",
    category: "calculators",
    slug: "emi-calculator",
    tags: ["emi calculator", "loan calculator", "emi calculator online"],
    icon: "dollar-sign",
    color: "bg-red-500",
  },
  {
    id: "percentage-calculator",
    title: "Percentage Calculator",
    description: "Calculate percentages, discounts, and percentage changes.",
    category: "calculators",
    slug: "percentage-calculator",
    tags: ["percentage calculator", "percent calculator", "what is %"],
    icon: "percent",
    color: "bg-red-500",
  },
  {
    id: "bmi-calculator",
    title: "BMI Calculator",
    description: "Calculate Body Mass Index online for health tracking.",
    category: "calculators",
    slug: "bmi-calculator",
    tags: ["bmi calculator", "body mass index", "health calculator"],
    icon: "heart",
    color: "bg-red-500",
  },
];

// QR Tools
export const QR_TOOLS: Tool[] = [
  {
    id: "qr-generator",
    title: "QR Code Generator",
    description: "Generate QR codes online for free.",
    category: "qr",
    slug: "qr-generator",
    tags: ["qr code generator", "generate qr code", "free qr code"],
    icon: "zap",
    color: "bg-indigo-500",
  },
  {
    id: "wifi-qr-generator",
    title: "Wi-Fi QR Code Generator",
    description: "Generate Wi-Fi QR codes to share network credentials.",
    category: "qr",
    slug: "wifi-qr-generator",
    tags: ["wifi qr code", "share wifi password", "network qr code"],
    icon: "wifi",
    color: "bg-indigo-500",
  },
];

// File Converters
export const CONVERTER_TOOLS: Tool[] = [
  {
    id: "file-converter",
    title: "File Converter",
    description: "Convert between different file formats online.",
    category: "converters",
    slug: "file-converter",
    tags: ["file converter", "change file extension", "convert file format"],
    icon: "swap-horizontal",
    color: "bg-teal-500",
  },
  {
    id: "jpg-converter",
    title: "JPG Converter",
    description: "Convert JPG to PNG, WebP, or other formats online.",
    category: "converters",
    slug: "jpg-converter",
    tags: ["jpg converter", "convert jpg", "jpg to png"],
    icon: "image",
    color: "bg-teal-500",
  },
  {
    id: "png-converter",
    title: "PNG Converter",
    description: "Convert PNG to JPG, WebP, or other formats online.",
    category: "converters",
    slug: "png-converter",
    tags: ["png converter", "convert png", "png to jpg"],
    icon: "image",
    color: "bg-teal-500",
  },
];