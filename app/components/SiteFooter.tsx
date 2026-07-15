export default function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-white/10 py-8 text-xs tracking-[0.08em] text-white/40 sm:mt-28 sm:py-10">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} ZenviorX</p>
        <p className="font-serif-cn text-sm tracking-normal text-white/50">留住那些没有再次发生的光。</p>
      </div>
    </footer>
  );
}
