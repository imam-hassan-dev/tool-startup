import Link from 'next/link';
import { Layers } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="glass sticky top-0 z-50 px-6 py-4 mb-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-white hover:text-blue-400 transition-colors">
          <Layers className="w-6 h-6 text-blue-500" />
          <span>ConvertSaaS</span>
        </Link>
        <div className="flex gap-6 text-sm font-medium text-slate-300">
          <Link href="/tool/png-to-jpg" className="hover:text-white transition-colors">Images</Link>
          <Link href="/tool/mp4-to-mp3" className="hover:text-white transition-colors">Video/Audio</Link>
          <Link href="/tool/docx-to-pdf" className="hover:text-white transition-colors">Documents</Link>
        </div>
      </div>
    </nav>
  );
}
