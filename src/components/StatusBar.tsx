'use client';

interface StatusBarProps {
  characterCount: number;
  encoding?: string;
}

export default function StatusBar({
  characterCount,
  encoding = 'UTF-8',
}: StatusBarProps) {
  return (
    <div className="flex items-center justify-between px-3 py-1 bg-gray-900 text-gray-500 text-[10px] uppercase font-medium tracking-wider border-t border-gray-800">
      <div className="flex gap-4">
        <span>{characterCount.toLocaleString()} characters</span>
        <span>{characterCount > 0 ? (characterCount / 5).toFixed(0) : 0} words (est)</span>
      </div>
      <div className="flex gap-4">
        <span>Markdown / GFM</span>
        <span>{encoding}</span>
      </div>
    </div>
  );
}
