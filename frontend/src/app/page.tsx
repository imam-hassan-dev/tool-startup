import Link from 'next/link';
import { Image, FileText, Film, Settings } from 'lucide-react';

export default function Home() {
  const tools = [
    { title: 'Images', icon: <Image className="w-8 h-8 text-blue-400" />, desc: 'Convert PNG, JPG, WEBP, SVG...', link: '/tool/png-to-jpg' },
    { title: 'Video & Audio', icon: <Film className="w-8 h-8 text-purple-400" />, desc: 'Convert MP4, MP3, GIF, WAV...', link: '/tool/mp4-to-mp3' },
    { title: 'Documents', icon: <FileText className="w-8 h-8 text-green-400" />, desc: 'Convert PDF, DOCX, PPT...', link: '/tool/pdf-to-docx' },
    { title: 'Utilities', icon: <Settings className="w-8 h-8 text-orange-400" />, desc: 'Merge, Split, Watermark...', link: '/tool/merge-pdf' },
  ];

  return (
    <div className="flex flex-col items-center justify-center pt-16">
      <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 text-center mb-6">
        Convert Anything, Securely.
      </h1>
      <p className="text-xl text-slate-400 text-center max-w-2xl mb-16">
        Fast, high-quality, and secure file conversion in the cloud. We handle the heavy lifting so you don't have to.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
        {tools.map((t, i) => (
          <Link key={i} href={t.link} className="glass glass-hover p-6 rounded-2xl flex flex-col items-center text-center group">
            <div className="w-16 h-16 rounded-full bg-slate-800/50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              {t.icon}
            </div>
            <h3 className="text-xl font-bold mb-2">{t.title}</h3>
            <p className="text-sm text-slate-400">{t.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
