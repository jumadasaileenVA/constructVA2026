export default function Footer() {
  return (
    <footer className="border-t border-line bg-white py-12">
      <div className="container-x flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-lg font-bold text-slate">AILEEN A. JUMADAS</p>
          <p className="text-sm font-medium text-steel">Construction Virtual Assistant</p>
          <p className="mt-4 text-sm">Organized Records. Reliable Support. Better Project Coordination.</p>
        </div>
        <p className="text-sm">&copy; {new Date().getFullYear()} Aileen A. Jumadas</p>
      </div>
    </footer>
  );
}
