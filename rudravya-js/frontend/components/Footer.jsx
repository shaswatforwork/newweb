export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200">
      <div className="container py-8 text-sm text-slate-600 flex flex-col sm:flex-row justify-between gap-2">
        <div>© {new Date().getFullYear()} RUDRAVYA</div>
        <div className="opacity-80">Made with Next.js + Tailwind</div>
      </div>
    </footer>
  );
}
