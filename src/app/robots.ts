import type { MetadataRoute } from "next";
import { PDF_TOOLS, IMAGE_TOOLS, DEV_TOOLS, TEXT_TOOLS, SEO_TOOLS, CALCULATORS, QR_TOOLS, CONVERTER_TOOLS } from "@/data/tools";

const SITE_URL =
	process.env.NEXT_PUBLIC_SITE_URL || "https://sarmad-dev-portfolio.vercel.app";

const allowedPaths = [
	"/",
	"/tools",
	"/tools/pdf",
	"/tools/image",
	"/tools/developer",
	"/tools/text",
	"/tools/seo",
	"/tools/calculators",
	"/tools/qr",
	"/tools/converters",
	"/blog",
	"/blog/how-to-compress-pdf-online",
	"/blog/how-to-reduce-pdf-size",
	"/blog/how-to-format-json-online",
	"/blog/how-to-compress-images-online",
	"/blog/how-to-resize-an-image",
	"/blog/how-to-generate-qr-code",
	"/blog/how-to-format-json-online",
	"/contact",
];

export default function robots(): MetadataRoute.Robots {
	const rules: MetadataRoute.Robots.Rule[] = [
		{
			userAgent: "*",
			allow: "/",
		},
	];

	// Add specific allow rules for important paths
	allowedPaths.forEach((path) => {
		rules.push({
			userAgent: "*",
			allow: path,
		});
	});

	return {
		rules,
		sitemap: `${SITE_URL}/sitemap.xml`,
		host: SITE_URL,
	};
}