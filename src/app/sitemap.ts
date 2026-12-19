import { MetadataRoute } from "next";
import { db } from "@/lib/db";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://speakfluidly.com";

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/pricing`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/contact`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/free-class`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/hotels`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/hotels/vi`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/level-check`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/global`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/testimonials`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${baseUrl}/blog`, changeFrequency: "weekly", priority: 0.8 },
  ];

  const posts = await db.post
    .findMany({ where: { published: true, createdAt: { lte: new Date() } }, select: { slug: true, updatedAt: true } })
    .catch(() => []);

  const postRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.updatedAt,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...postRoutes];
}
