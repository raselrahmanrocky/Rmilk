'use client';

import {
  Trash2,
  RotateCcw,
  Clipboard,
  Upload,
  Download,
  Save,
  Maximize2,
  Minimize2,
  FileText,
} from 'lucide-react';

interface ToolbarProps {
  onClear: () => void;
  onReset: () => void;
  onCopy: () => void;
  onUpload: (content: string) => void;
  onSave: () => void;
  onDownload: () => void;
  onExportDocx: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
}

export default function Toolbar({
  onClear,
  onReset,
  onCopy,
  onUpload,
  onSave,
  onDownload,
  onExportDocx,
  isFullscreen,
  onToggleFullscreen,
  fileInputRef,
}: ToolbarProps) {
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target?.result as string;
        onUpload(content);
      };
      reader.readAsText(file);
      e.target.value = '';
    }
  };

  return (
    <div className="flex items-center gap-1 px-3 py-2 bg-gray-900 border-b border-gray-700">
      <div className="flex items-center mr-4">
        <span className="text-white font-bold text-lg tracking-tight">Rmilk</span>
        <span className="ml-2 text-xs text-gray-500 bg-gray-800 px-1.5 py-0.5 rounded uppercase font-medium">v1.0</span>
      </div>

      <button
        onClick={onClear}
        className="p-2 text-gray-400 hover:text-red-400 hover:bg-gray-800 rounded transition-colors"
        title="Delete (Clear all)"
      >
        <Trash2 size={18} />
      </button>

      <button
        onClick={onReset}
        className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded transition-colors"
        title="Reset (to default text)"
      >
        <RotateCcw size={18} />
      </button>

      <button
        onClick={onCopy}
        className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded transition-colors"
        title="Copy to clipboard"
      >
        <Clipboard size={18} />
      </button>

      <div className="w-px h-6 bg-gray-700 mx-1" />

      <input
        ref={fileInputRef}
        type="file"
        accept=".md,.markdown,.txt"
        onChange={handleFileUpload}
        className="hidden"
      />
      <button
        onClick={() => fileInputRef.current?.click()}
        className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded transition-colors"
        title="Upload Markdown"
      >
        <Upload size={18} />
      </button>

      <button
        onClick={onSave}
        className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded transition-colors"
        title="Save as Markdown"
      >
        <Save size={18} />
      </button>

      <button
        onClick={onDownload}
        className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded transition-colors"
        title="Download Markdown"
      >
        <Download size={18} />
      </button>

      <button
        onClick={onExportDocx}
        className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded transition-colors"
        title="Export to DOCX"
      >
        <FileText size={18} />
      </button>

      <div className="w-px h-6 bg-gray-700 mx-1" />

      <button
        onClick={onToggleFullscreen}
        className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded transition-colors"
        title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
      >
        {isFullscreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
      </button>
    </div>
  );
}
