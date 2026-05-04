import Uploader from '@/components/Uploader';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default async function ToolPage({ params }: { params: { type: string } }) {
  const resolvedParams = await params;
  const { type } = resolvedParams;
  const title = type.split('-to-').map(s => s.toUpperCase()).join(' to ');

  return (
    <div className="max-w-4xl mx-auto pt-8">
      <Link href="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-white mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Tools
      </Link>
      
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Convert {title}</h1>
        <p className="text-lg text-slate-400">Upload your file below. We process it securely and delete it after 24 hours.</p>
      </div>

      <Uploader type={type} />
    </div>
  );
}
