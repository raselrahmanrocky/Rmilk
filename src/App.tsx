'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Toolbar from './components/Toolbar';
import StatusBar from './components/StatusBar';
import MarkdownEditor from './components/MarkdownEditor';
import MarkdownPreview from './components/MarkdownPreview';
import { defaultMarkdown } from './lib/defaultContent';
import { formatMarkdown } from './lib/markdownFormatter';

export default function App() {
  const [content, setContent] = useState('');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsMounted(true);
    const saved = localStorage.getItem('nmilk-content');
    if (saved) {
      setContent(formatMarkdown(saved));
    } else {
      setContent(formatMarkdown(defaultMarkdown));
    }
  }, []);

  useEffect(() => {
    if (isMounted && content) {
      localStorage.setItem('nmilk-content', content);
    }
  }, [content, isMounted]);

  const handleClear = useCallback(() => {
    if (confirm('Are you sure you want to clear all content?')) {
      setContent('');
      localStorage.removeItem('nmilk-content');
    }
  }, []);

  const handleReset = useCallback(() => {
    if (confirm('Reset to default content?')) {
      const formatted = formatMarkdown(defaultMarkdown);
      setContent(formatted);
      localStorage.setItem('nmilk-content', formatted);
    }
  }, []);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(content);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  }, [content]);

  const handleUpload = useCallback((newContent: string) => {
    setContent(formatMarkdown(newContent));
    localStorage.setItem('nmilk-content', formatMarkdown(newContent));
  }, []);

  const handleSave = useCallback(() => {
    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'document.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [content]);

  const handleDownload = useCallback(() => {
    handleSave();
  }, [handleSave]);

  const handleExportDocx = useCallback(async () => {
    try {
      const response = await fetch('/api/export/docx', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ markdown: content, filename: 'document.docx' })
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.details || data.error || 'Failed to export DOCX');
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'document.docx';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Export failed:', error);
      alert(error instanceof Error ? error.message : 'Failed to export DOCX. Please try again.');
    }
  }, [content]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable full-screen mode: ${err.message}`);
      });
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  }, []);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  if (!isMounted) {
    return (
      <div className="flex items-center justify-center h-screen bg-[#0d1117]">
        <div className="text-gray-500 font-mono animate-pulse">Initializing Rmilk...</div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`flex flex-col h-screen bg-[#0d1117] selection:bg-blue-500/20 ${isFullscreen ? 'fixed inset-0 z-50' : ''}`}
    >
      <Toolbar
        onClear={handleClear}
        onReset={handleReset}
        onCopy={handleCopy}
        onUpload={handleUpload}
        onSave={handleSave}
        onDownload={handleDownload}
        onExportDocx={handleExportDocx}
        isFullscreen={isFullscreen}
        onToggleFullscreen={toggleFullscreen}
        fileInputRef={fileInputRef}
      />

      <div className="flex flex-1 overflow-hidden">
        <div className="w-1/2 border-r border-[#30363d]">
          <MarkdownEditor
            value={content}
            onChange={setContent}
          />
        </div>
        <div className="w-1/2 bg-[#0d1117] overflow-hidden">
          <MarkdownPreview
            content={content}
          />
        </div>
      </div>

      <StatusBar characterCount={content.length} />
    </div>
  );
}