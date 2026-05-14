'use client';

import { useEffect, useRef, memo } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import remarkBreaks from 'remark-breaks';
import rehypeKatex from 'rehype-katex';
import rehypeRaw from 'rehype-raw';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import mermaid from 'mermaid';
import 'katex/dist/katex.min.css';

// Initialize mermaid
mermaid.initialize({
  startOnLoad: true,
  theme: 'dark',
  securityLevel: 'loose',
  fontFamily: 'Inter, system-ui, sans-serif',
});

const Mermaid = ({ chart }: { chart: string }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current && chart) {
      ref.current.removeAttribute('data-processed');
      try {
        mermaid.contentLoaded();
      } catch (e) {
        console.error('Mermaid render error:', e);
      }
    }
  }, [chart]);

  return (
    <div className="mermaid bg-transparent flex justify-center py-4 overflow-x-auto" ref={ref}>
      {chart}
    </div>
  );
};

const components: any = {
  code({ inline, className, children }: any) {
    const match = /language-(\w+)/.exec(className || '');
    const lang = match ? match[1] : '';

    if (!inline && lang === 'mermaid') {
      return <Mermaid chart={String(children).replace(/\n$/, '')} />;
    }

    if (!inline && match) {
      return (
        <SyntaxHighlighter
          style={vscDarkPlus as any}
          language={lang}
          PreTag="div"
          className="rounded-md !bg-gray-800/50 !m-0"
        >
          {String(children).replace(/\n$/, '')}
        </SyntaxHighlighter>
      );
    }

    return (
      <code className={`${className} bg-gray-800 px-1.5 py-0.5 rounded text-sm font-medium`}>
        {children}
      </code>
    );
  },
  h1: ({ children }: any) => <h1 className="border-b border-gray-800 pb-2 mb-6 text-3xl font-bold tracking-tight">{children}</h1>,
  h2: ({ children }: any) => <h2 className="border-b border-gray-800 pb-1 mt-8 mb-4 text-2xl font-semibold tracking-tight">{children}</h2>,
  hr: () => <hr className="border-gray-800 my-8" />,
  table: ({ children }: any) => (
    <div className="overflow-x-auto my-6">
      <table className="w-full border-collapse border border-gray-800 text-sm">
        {children}
      </table>
    </div>
  ),
  th: ({ children }: any) => <th className="border border-gray-800 bg-gray-900/50 p-2 font-semibold text-left">{children}</th>,
  td: ({ children }: any) => <td className="border border-gray-800 p-2">{children}</td>,
  blockquote: ({ children }: any) => (
    <blockquote className="border-l-4 border-gray-700 pl-4 py-1 italic text-gray-400 my-6 bg-gray-900/30">
      {children}
    </blockquote>
  ),
};

const Preview = ({ content }: { content: string }) => {
  return (
    <div className="h-full overflow-auto bg-[#0d1117] text-[#c9d1d9] p-8 prose prose-invert prose-blue max-w-none prose-pre:bg-transparent prose-pre:p-0">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath, remarkBreaks]}
        rehypePlugins={[rehypeKatex, rehypeRaw]}
        components={components}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};

export default memo(Preview);
