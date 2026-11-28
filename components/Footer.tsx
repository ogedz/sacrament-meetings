export default function Footer() {
  return (
    <footer className="site-header mt-auto border-t border-emerald-200/70 bg-gradient-to-r from-emerald-50/90 via-white/90 to-blue-50/90 px-4 py-6 text-center text-sm backdrop-blur-xl">

      <p className="font-bold text-blue-950">
        © {new Date().getFullYear()} Monday Ogedengbe
      </p>

      <p className="mt-1 font-medium text-slate-600">
        WDD430 – Web Full-Stack Development
      </p>

      <div className="mx-auto my-3 h-px max-w-xs bg-gradient-to-r from-transparent via-emerald-300 to-transparent" />

      <p className="font-semibold text-emerald-800">
        BYU Pathway
      </p>

      <p className="mt-1 text-xs font-medium text-blue-900">
        The Church of Jesus Christ of Latter-day Saints
      </p>

    </footer>
  );
}