'use client';

import { useState, useRef } from 'react';
import { UploadCloud, CheckCircle, AlertCircle, Loader2, Download } from 'lucide-react';

export default function Uploader({ type }: { type: string }) {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<'idle'|'processing'|'completed'|'failed'>('idle');
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setStatus('processing');
    setErrorMsg('');

    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', type);

    try {
      const workerUrl = process.env.NEXT_PUBLIC_WORKER_URL || 'http://localhost:8080';
      const response = await fetch(`${workerUrl}/api/convert`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        let errText = 'Conversion failed.';
        try {
          const errData = await response.json();
          errText = errData.error || errText;
        } catch {
          errText = await response.text() || errText;
        }
        throw new Error(errText);
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      setDownloadUrl(url);
      setStatus('completed');

    } catch (error: any) {
      setStatus('failed');
      setErrorMsg(error.message);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto mt-10">
      <div 
        className={`glass p-12 rounded-2xl flex flex-col items-center justify-center border-2 border-dashed transition-all ${status === 'idle' ? 'border-slate-600 hover:border-blue-500 cursor-pointer' : 'border-slate-700'}`}
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        onClick={() => status === 'idle' && fileInputRef.current?.click()}
      >
        {status === 'idle' && (
          <>
            <UploadCloud className="w-16 h-16 text-blue-500 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Drag & Drop your file</h3>
            <p className="text-slate-400">or click to browse files (Max 20MB)</p>
            {file && <p className="mt-4 text-green-400 font-medium">Selected: {file.name}</p>}
          </>
        )}

        {status === 'processing' && (
          <div className="text-center">
            <Loader2 className="w-16 h-16 text-purple-500 animate-spin mx-auto mb-4" />
            <h3 className="text-xl font-semibold">Processing File...</h3>
            <p className="text-slate-400 mt-2">Uploading and converting. This might take a few moments.</p>
          </div>
        )}

        {status === 'completed' && (
          <div className="text-center">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-4">Conversion Complete!</h3>
            {downloadUrl && (
              <a href={downloadUrl} download={`converted_${file?.name.split('.')[0]}.${type.split('-to-')[1]}`} className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-medium transition-colors">
                <Download className="w-5 h-5" /> Download File
              </a>
            )}
            <button onClick={() => { setStatus('idle'); setFile(null); }} className="block mx-auto mt-4 text-sm text-slate-400 hover:text-white">Convert another file</button>
          </div>
        )}

        {status === 'failed' && (
          <div className="text-center">
            <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Conversion Failed</h3>
            <p className="text-red-400 text-sm">{errorMsg}</p>
            <button onClick={() => { setStatus('idle'); setFile(null); }} className="mt-6 bg-slate-800 hover:bg-slate-700 text-white px-6 py-2 rounded-lg font-medium transition-colors">Try Again</button>
          </div>
        )}
        
        <input 
          type="file" 
          ref={fileInputRef} 
          className="hidden" 
          onChange={handleFileChange}
        />
      </div>

      {status === 'idle' && file && (
        <button 
          onClick={handleUpload}
          className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-4 rounded-xl font-bold text-lg transition-all shadow-lg hover:shadow-blue-500/25"
        >
          Start Conversion
        </button>
      )}
    </div>
  );
}
