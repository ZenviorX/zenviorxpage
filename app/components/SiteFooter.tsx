import { siteConfig } from "../site";

export default function SiteFooter() {
  return (
    <footer className="mt-12 border-t border-white/45 py-8 text-sm text-zinc-600">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} ZenviorX. 持续记录，持续完善。</p>
        <div className="flex flex-wrap gap-4">
          <a
            className="font-semibold transition hover:text-sky-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            className="font-semibold transition hover:text-sky-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
            href={`mailto:${siteConfig.email}`}
          >
            邮箱
          </a>
        </div>
      </div>
    </footer>
  );
}
