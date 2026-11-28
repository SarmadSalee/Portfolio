import type { MetadataRoute } from "next";
import { PDF_TOOLS, IMAGE_TOOLS, DEV_TOOLS, TEXT_TOOLS, SEO_TOOLS, CALCULATORS, QR_TOOLS, CONVERTER_TOOLS } from "@/data/tools";

const SITE_URL =
	process.env.NEXT_PUBLIC_SITE_URL || "https://sarmad-dev-portfolio.vercel.app";

const allTools: { category: string; tool: { slug: string } }[] = [
	...PDF_TOOLS.map((tool) => ({ category: "pdf", slug: tool.slug })),
	...IMAGE_TOOLS.map((tool) => ({ category: "image", slug: tool.slug })),
	...DEV_TOOLS.map((tool) => ({ category: "developer", slug: tool.slug })),
	...TEXT_TOOLS.map((tool) => ({ category: "text", slug: tool.slug })),
	...SEO_TOOLS.map((tool) => ({ category: "seo", slug: tool.slug })),
	...CALCULATORS.map((tool) => ({ category: "calculators", slug: tool.slug })),
	...QR_TOOLS.map((tool) => ({ category: "qr", slug: tool.slug })),
	...CONVERTER_TOOLS.map((tool) => ({ category: "converters", slug: tool.slug })),
];

export default function sitemap(): MetadataRoute.Sitemap {
	const pages: MetadataRoute.PageData[] = [
		{
			url: SITE_URL,
			lastModified: new Date(),
			changeFrequency: "monthly",
			priority: 1,
		},
		{
			url: `${SITE_URL}/contact`,
			lastModified: new Date(),
			changeFrequency: "monthly",
			priority: 0.8,
		},
	];

	// Category pages
	const categoryPages = [
		"pdf",
		"image",
		"developer",
		"text",
		"seo",
		"calculators",
		"qr",
		"converters",
	].map((category) => ({
		url: `${SITE_URL}/tools/${category}`,
		lastModified: new Date(),
		changeFrequency: "monthly",
		priority: 0.7,
	}));

	// Tool pages
	const toolPages = allTools.map((entry) => ({
		url: `${SITE_URL}/tools/${entry.category}/${entry.slug}`,
		lastModified: new Date(),
		changeFrequency: "weekly",
		priority: 0.5,
	}));

	// Blog articles (placeholder - will be expanded)
	const blogArticles = [
		{
			url: `${SITE_URL}/blog/how-to-compress-pdf-online`,
			lastModified: new Date(),
			changeFrequency: "monthly",
			priority: 0.5,
		},
		{
			url: `${SITE_URL}/blog/how-to-reduce-pdf-size`,
			lastModified: new Date(),
			changeFrequency: "monthly",
			priority: 0.5,
		},
		{
			url: `${SITE_URL}/blog/how-to-format-json-online`,
			lastModified: new Date(),
			changeFrequency: "monthly",
			priority: 0.5,
		},
	];

	return [...pages, ...categoryPages, ...toolPages, ...blogArticles];
}
