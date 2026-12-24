import { getPortfolioPosts } from 'app/portfolio/utils'

export const baseUrl = 'https://craigg.dev'

export default async function sitemap() {
  let projects = getPortfolioPosts().map((post) => ({
    url: `${baseUrl}/portfolio/${post.slug}`,
    lastModified: post.metadata.publishedAt,
  }))

  let routes = ['', '/portfolio'].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString().split('T')[0],
  }))

  return [...routes, ...projects]
}
