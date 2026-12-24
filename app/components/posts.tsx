import Link from 'next/link'
import { formatDate, getPortfolioPosts } from 'app/portfolio/utils'

function ProjectList({ limit }: { limit?: number }) {
  let allPosts = getPortfolioPosts().sort((a, b) => {
    if (new Date(a.metadata.publishedAt) > new Date(b.metadata.publishedAt)) {
      return -1
    }
    return 1
  })

  return (
    <div className="flex flex-col space-y-3">
      {allPosts.slice(0, limit).map((post) => (
        <Link
          key={encodeURIComponent(post.slug)}
          className="group block rounded-lg border border-neutral-200 dark:border-neutral-800 px-4 py-3 transition-all hover:border-neutral-400 hover:bg-neutral-50 dark:hover:border-neutral-600 dark:hover:bg-neutral-900"
          href={`/portfolio/${encodeURIComponent(post.slug)}`}
        >
          <div className="flex flex-col md:flex-row md:items-baseline md:justify-between">
            <p className="font-medium text-neutral-900 dark:text-neutral-100 tracking-tight">
              {post.metadata.title}
            </p>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 tabular-nums">
              {formatDate(post.metadata.publishedAt, false)}
            </p>
          </div>
          {post.metadata.summary && (
            <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
              {post.metadata.summary}
            </p>
          )}
        </Link>
      ))}
    </div>
  )
}

export function RecentPortfolioPosts() {
  return (
    <div>
      <ProjectList limit={3} />
      <Link
        className="mt-4 flex items-center transition-all hover:text-neutral-800 dark:hover:text-neutral-100"
        href="/portfolio"
      >
        View more projects
      </Link>
    </div>
  )
}

export function PortfolioPosts() {
  return <ProjectList />
}
