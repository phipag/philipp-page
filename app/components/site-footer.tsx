export default function SiteFooter() {
  return (
    <footer className="border-t border-gray-200/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 text-sm text-gray-600 sm:flex-row sm:items-center sm:justify-between md:px-10">
        <p>© {new Date().getFullYear()} Philipp Page</p>
        <a
          href="https://www.swisstopo.admin.ch/en/height-model-swissalti3d"
          className="transition-colors hover:text-black"
        >
          Terrain © swisstopo
        </a>
      </div>
    </footer>
  );
}
